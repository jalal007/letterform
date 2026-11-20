import { NextResponse } from "next/server";
import { getEmailById } from "@/lib/data";

export async function GET(request, { params }) {
  const emailId = params?.id;
  const data = await getEmailById(emailId);
  return NextResponse.json(data);
}
