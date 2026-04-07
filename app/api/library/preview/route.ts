import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");
  const rawName = request.nextUrl.searchParams.get("name") || "library-material.pdf";

  if (!rawUrl) {
    return NextResponse.json({ message: "Missing url parameter" }, { status: 400 });
  }

  let sourceUrl: URL;

  try {
    sourceUrl = new URL(rawUrl);
  } catch {
    return NextResponse.json({ message: "Invalid url parameter" }, { status: 400 });
  }

  if (!/^https:$/.test(sourceUrl.protocol)) {
    return NextResponse.json({ message: "Only https URLs are allowed" }, { status: 400 });
  }

  try {
    const response = await fetch(sourceUrl.toString(), {
      method: "GET",
      redirect: "follow",
    });

    if (!response.ok || !response.body) {
      return NextResponse.json({ message: "Failed to fetch file" }, { status: 502 });
    }

    const headers = new Headers();
    const lowerName = rawName.toLowerCase();
    const sourceType = (response.headers.get("content-type") || "").toLowerCase();
    const isPdf = lowerName.endsWith(".pdf") || sourceType.includes("application/pdf");

    headers.set("Content-Type", isPdf ? "application/pdf" : sourceType || "application/octet-stream");
    headers.set("Content-Disposition", `inline; filename=\"${rawName.replace(/\"/g, "")}\"`);
    headers.set("Cache-Control", "private, max-age=300");
    headers.set("X-Content-Type-Options", "nosniff");

    return new NextResponse(response.body, {
      status: 200,
      headers,
    });
  } catch {
    return NextResponse.json({ message: "Failed to fetch file" }, { status: 502 });
  }
}
