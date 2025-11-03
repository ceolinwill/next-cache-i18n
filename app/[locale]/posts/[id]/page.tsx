"use cache";

import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Home({
  params,
}: PageProps<"/[locale]/posts/[id]">) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Posts");

  return (
    <main className="flex flex-col gap-4 mt-4">
      <h2 className="font-semibold text-lg">{t("title", { id })}</h2>
    </main>
  );
}
