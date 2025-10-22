import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Home({ params }: PageProps<"/[locale]">) {
  "use cache";

  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("HomePage");

  return (
    <main className="flex flex-col gap-2">
      <h1 className="font-semibold text-xl">{t("title")}</h1>
      <Link href="/posts/1" className="text-blue-600 hover:underline">
        {t("seePosts")}
      </Link>
    </main>
  );
}
