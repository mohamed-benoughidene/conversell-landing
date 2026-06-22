import { ConvexReactClient } from "convex/react";

let client: ConvexReactClient | null = null;

export function getConvexClient(): ConvexReactClient {
  if (!client) {
    const url = import.meta.env.VITE_CONVEX_URL;
    if (!url)
      throw new Error(
        "VITE_CONVEX_URL not set. Create a .env.local file with VITE_CONVEX_URL=<your convex deployment URL>",
      );
    client = new ConvexReactClient(url);
  }
  return client;
}
