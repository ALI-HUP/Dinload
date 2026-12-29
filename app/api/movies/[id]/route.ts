
import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // جلوگیری از دسترسی به فایل‌های خارج از پوشه
    if (!/^[a-z0-9-]+$/.test(id)) {
      return NextResponse.json(
        { error: "شناسه نامعتبر است" },
        { status: 400 }
      );
    }

    const filePath = path.join(
      process.cwd(),
      "data",
      "movie-details",
      `${id}.json`
    );

    const content = await readFile(filePath, "utf-8");
    const data = JSON.parse(content);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "محتوای موردنظر پیدا نشد" },
      { status: 404 }
    );
  }
}
