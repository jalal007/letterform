import { NextResponse } from "next/server";
import { getAllEmails } from "@/lib/data";

export async function GET() {
  const data = await getAllEmails();
  return NextResponse.json(data);
}
