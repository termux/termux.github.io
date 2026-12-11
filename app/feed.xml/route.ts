import { allPosts, atom } from "@/lib/feed";
export const dynamic = "force-static";
export const GET = () => atom("/feed.xml", allPosts().slice(0, 10));
