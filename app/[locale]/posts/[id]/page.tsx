import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPostData } from "@/db";

export function generateStaticParams() {
  return [{ id: "1", locale: "en" }];
}

export default async function Home({
  params,
}: PageProps<"/[locale]/posts/[id]">) {
  "use cache";

  const { locale, id } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Posts");
  const post = await getPostData(id);

  return (
    <main className="flex flex-col gap-4">
      <h2 className="font-semibold text-lg">{t("title", { id })}</h2>

      <article>
        <h3 className="font-semibold text-md">{post.title}</h3>
        <p>{post.content}</p>
      </article>
    </main>
  );
}
