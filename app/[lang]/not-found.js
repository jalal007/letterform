import NotFound from "@/components/NotFound";

export default function LangNotFound({ params }) {
  return <NotFound lang={params.lang} />;
}
