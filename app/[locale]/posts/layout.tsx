import { getTranslations, setRequestLocale } from "next-intl/server";
import { Sidebar } from "./Sidebar";

export default async function PostsLayout({
  children,
  params,
}: LayoutProps<"/[locale]/posts">) {
  "use cache";

  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Posts");

  return (
    <div className="flex gap-4">
      <aside className="max-w-3xs flex flex-col gap-4 bg-neutral-100 p-4 text-neutral-950">
        <h3 className="font-semibold">{t("all")}</h3>
        <Sidebar />
      </aside>

      <div>{children}</div>
    </div>
  );
}
