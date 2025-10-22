"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

// Create an array with IDs from 1 to 10 for demonstration purposes
const postIds = Array.from({ length: 10 }, (_, i) => i + 1);

function isActive(pathname: string, id: number) {
  return pathname === `/posts/${id}`;
}

export function Sidebar() {
  const pathname = usePathname();
  const t = useTranslations("Posts");

  return (
    <nav>
      <ul>
        {postIds.map((id) => (
          <li
            key={id}
            className={isActive(pathname, id) ? "text-blue-600" : ""}
          >
            <Link href={`/posts/${id}`}>{t("title", { id })}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
