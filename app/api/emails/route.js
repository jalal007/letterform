import { NextResponse } from "next/server";
import { getEmails } from "@/lib/data";

export async function GET() {
  try {
    const emails = await getEmails();

    return NextResponse.json(emails, {
      status: 200,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch emails." },
      { status: 500 },
    );
  }
}
