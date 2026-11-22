import { readFile, writeFile } from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "data", "emails.json");

export async function getEmails() {
  const fileContent = await readFile(filePath, "utf-8");
  return JSON.parse(fileContent);
}

export async function saveEmails(emails) {
  await writeFile(filePath, JSON.stringify(emails, null, 2), "utf-8");
}
