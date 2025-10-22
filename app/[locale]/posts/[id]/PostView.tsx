import { getPostData } from "@/db";

export async function PostView({ postId }: { postId: string }) {
  const post = await getPostData(postId);

  return (
    <article>
      <h3 className="font-semibold text-md">{post.title}</h3>
      <p>{post.content}</p>
    </article>
  );
}
