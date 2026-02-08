import { PostsGrid } from "@/components/posts-grid";
import { Post } from "@/types/types";
import { Suspense } from "react";

export default async function Page() {
  const data = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const posts: Post[] = await data.json();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-8 pt-12 pb-6">
        <h1 className="text-4xl font-extrabold italic text-white tracking-tight">
          Posts
        </h1>
        <p className="text-white/80 mt-3 text-base max-w-2xl">
          Browse the latest posts from the community
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-8 pb-12">
        <Suspense fallback={<div className="text-purple-200">Loading...</div>}>
          <PostsGrid posts={posts} />
        </Suspense>
      </div>
    </div>
  );
}
