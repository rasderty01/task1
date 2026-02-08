import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Post } from "@/types/types";
import { PostImage } from "@/components/post-image";

export function PostsGrid({ posts }: { posts: Post[] }) {
  return (
    <>
      {posts.map((post: Post) => (
        <div key={post.id} className="group">
          <Card className="border-0 bg-linear-to-b from-[#5911b1] via-[#5911b1] to-[#b32ea3] ring-1 ring-white/10 transition-all duration-300 group-hover:ring-purple-400/40 group-hover:-translate-y-0.5">
            <PostImage
              src={`https://picsum.photos/seed/${post.id}/400/200`}
              alt={post.title}
            />
            <CardHeader>
              <CardTitle className="text-white font-semibold leading-snug">
                {post.title}
              </CardTitle>
              <CardDescription>
                <Badge
                  variant="secondary"
                  className="bg-white/10 text-white/80 border border-white/15 hover:bg-white/15"
                >
                  User {post.userId}
                </Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="text-white/70 text-sm leading-relaxed">
              {post.body}
            </CardContent>
          </Card>
        </div>
      ))}
    </>
  );
}
