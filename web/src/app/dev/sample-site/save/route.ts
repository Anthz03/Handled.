import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Development only: saves an exported sample-site image into public/sample/. Only the known names are accepted.
const NAMES = new Set(["leaf-and-whisk-mobile", "leaf-and-whisk-mobile-bar"]);

export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });
  const name = new URL(req.url).searchParams.get("name") ?? "";
  if (!NAMES.has(name)) return new Response("unknown name", { status: 400 });
  const dir = path.join(process.cwd(), "public", "sample");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, `${name}.webp`), Buffer.from(await req.arrayBuffer()));
  return new Response(null, { status: 204 });
}
