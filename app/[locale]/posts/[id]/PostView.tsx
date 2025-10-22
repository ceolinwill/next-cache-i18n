import { getPostData } from "@/db";

export async function PostView({
  children,
  postId,
}: {
  children: React.ReactNode;
  postId: string;
}) {
  "use cache";

  const post = await getPostData(postId);

  return (
    <article>
      <h3 className="font-semibold text-md">{post.title}</h3>
      <p>{post.content}</p>
      {children}
    </article>
  );
}
