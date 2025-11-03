import { setRequestLocale } from "next-intl/server";

export default async function PostsLayout({
  children,
  params,
}: LayoutProps<"/[locale]/posts">) {
  "use cache";

  const { locale } = await params;
  setRequestLocale(locale);

  return <div className="flex gap-4">{children}</div>;
}
