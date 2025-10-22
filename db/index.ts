function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getPostData(id: string) {
  "use cache";

  await sleep(3000); // Simulate a delay

  return {
    id,
    title: `Post ${id}`,
    content: `This is the content of post ${id}.`,
  };
}
