import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Pin the project root to this folder. Without it, a copy of the project
  // inside another checkout (such as a git worktree) picks the outer folder
  // as root, and edits to some files stop invalidating the dev cache.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
