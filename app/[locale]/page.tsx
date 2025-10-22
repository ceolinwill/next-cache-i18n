import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Home({ params }: PageProps<"/[locale]">) {
  "use cache";

  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("HomePage");

  return <main>{t("title")}</main>;
}
