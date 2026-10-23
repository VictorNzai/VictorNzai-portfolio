import path from "node:path";
import { fileURLToPath } from "node:url";

// Pin the project root so a stray lockfile in a parent folder (e.g. C:\Users\victo) isn't picked up.
const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: root,
  turbopack: { root },
};

export default nextConfig;
