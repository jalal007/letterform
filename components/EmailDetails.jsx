import { getDictionary } from "@/app/[lang]/dictionaries";
export default async function EmailDetails({ id, lang }) {
  const dictionary = await getDictionary(lang);
  return <div>EmailDetails {dictionary.views}</div>;
}
