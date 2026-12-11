import { allPosts, atom } from "@/lib/feed";
export const dynamic = "force-static";
export const GET = () => atom("/feed/security.xml", allPosts().filter((p) => p.category === "security"));
