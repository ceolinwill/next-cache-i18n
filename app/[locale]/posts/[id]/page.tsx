import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { PostView } from "./PostView";
import { RuntimeData } from "./RuntimeData";

export function generateStaticParams() {
  return [{ id: "1", locale: "en" }];
}

export default async function Home({
  params,
}: PageProps<"/[locale]/posts/[id]">) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Posts");

  return (
    <main className="flex flex-col gap-4">
      <h2 className="font-semibold text-lg">{t("title", { id })}</h2>

      <PostView postId={id}>
        <Suspense fallback={<p>Loading runtime data...</p>}>
          <RuntimeData />
        </Suspense>
      </PostView>
    </main>
  );
}
