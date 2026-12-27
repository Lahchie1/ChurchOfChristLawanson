import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";

const REPO_OWNER = process.env.GITHUB_REPO_OWNER || "Lahchie1";
const REPO_NAME = process.env.GITHUB_REPO_NAME || "ChurchOfChristLawanson";
const FILE_PATH = "src/data/bulletin-data.json";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${FILE_PATH}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
        },
        cache: "no-store",
      }
    );
    if (res.ok) {
      const json = await res.json();
      const content = Buffer.from(json.content, "base64").toString("utf-8");
      return NextResponse.json({
        authenticated: true,
        data: JSON.parse(content),
      });
    }
  }

  const localPath = path.resolve(process.cwd(), FILE_PATH);
  const localContent = fs.readFileSync(localPath, "utf-8");
  return NextResponse.json({
    authenticated: true,
    data: JSON.parse(localContent),
  });
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const formatted = `${JSON.stringify(body, null, 2)}\n`;
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${FILE_PATH}`;
    const getRes = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
    });

    if (!getRes.ok) {
      const errText = await getRes.text();
      return NextResponse.json(
        { error: `Failed to read GitHub file: ${errText}` },
        { status: 500 }
      );
    }

    const existing = await getRes.json();
    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "chore(cms): update website bulletin & schedule data",
        content: Buffer.from(formatted, "utf-8").toString("base64"),
        sha: existing.sha,
        branch: "main",
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      return NextResponse.json(
        { error: `Failed to save to GitHub: ${errText}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "github",
      message:
        "Saved to GitHub. Vercel will automatically rebuild and publish your changes in ~1 minute.",
    });
  }

  // Local fallback if GITHUB_TOKEN is not set in local dev
  if (process.env.NODE_ENV !== "production") {
    const localPath = path.resolve(process.cwd(), FILE_PATH);
    fs.writeFileSync(localPath, formatted, "utf-8");
    return NextResponse.json({
      ok: true,
      mode: "local",
      message: "Saved to local src/data/bulletin-data.json.",
    });
  }

  return NextResponse.json(
    {
      error:
        "GITHUB_TOKEN is not configured in Vercel Environment Variables. Add GITHUB_TOKEN to save updates from the live CMS.",
    },
    { status: 500 }
  );
}
