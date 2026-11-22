import { NextResponse } from "next/server";
import { getEmails, saveEmails } from "@/lib/data";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const emails = await getEmails();

    const email = emails.find((item) => String(item.id) === String(id));

    if (!email) {
      return NextResponse.json(
        { message: `Email with id ${id} was not found.` },
        { status: 404 },
      );
    }

    return NextResponse.json(email, {
      status: 200,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch email." },
      { status: 500 },
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const emails = await getEmails();

    const emailIndex = emails.findIndex(
      (item) => String(item.id) === String(id),
    );

    if (emailIndex === -1) {
      return NextResponse.json(
        { message: `Email with id ${id} was not found.` },
        { status: 404 },
      );
    }

    const updates = await request.json();

    if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
      return NextResponse.json(
        { message: "Invalid request body." },
        { status: 400 },
      );
    }

    const allowedFields = ["subject", "body"];
    const requestedFields = Object.keys(updates);

    if (requestedFields.length === 0) {
      return NextResponse.json(
        { message: "At least one field is required." },
        { status: 400 },
      );
    }

    const invalidFields = requestedFields.filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      return NextResponse.json(
        {
          message: `You can only update subject and body. Invalid fields: ${invalidFields.join(", ")}`,
        },
        { status: 400 },
      );
    }

    for (const field of requestedFields) {
      if (typeof updates[field] !== "string") {
        return NextResponse.json(
          { message: `${field} must be a string.` },
          { status: 400 },
        );
      }
    }

    emails[emailIndex] = {
      ...emails[emailIndex],
      ...updates,
    };

    await saveEmails(emails);

    return NextResponse.json(emails[emailIndex], {
      status: 200,
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Invalid JSON request body." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { message: "Failed to update email." },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const emails = await getEmails();

    const emailIndex = emails.findIndex(
      (item) => String(item.id) === String(id),
    );

    if (emailIndex === -1) {
      return NextResponse.json(
        { message: `Email with id ${id} was not found.` },
        { status: 404 },
      );
    }

    const deletedEmail = emails[emailIndex];

    const updatedEmails = emails.filter(
      (item) => String(item.id) !== String(id),
    );

    await saveEmails(updatedEmails);

    return NextResponse.json(
      {
        message: "Email deleted successfully.",
        email: deletedEmail,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete email." },
      { status: 500 },
    );
  }
}
