import { Info } from "@/app/Info";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(Info);
}
