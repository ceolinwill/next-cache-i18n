import { getTranslations, setRequestLocale } from "next-intl/server";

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

  return <main>{t("title", { id })}</main>;
}
