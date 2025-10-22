import { headers } from "next/headers";

export async function RuntimeData() {
  const h = await headers();

  return <div className="bg-neutral-100 my-4 p-4">{JSON.stringify(h)}</div>;
}
