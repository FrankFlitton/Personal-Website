import { MDXDocument } from "@/types";
import { readFileSync, readdirSync } from "fs";
import { serialize } from "next-mdx-remote/serialize";
import { join } from "path";
import { parse } from "yaml";
import remarkGfm from "remark-gfm";

// next-mdx-remote v6 strips JS expressions by default, which would blank props
// like `images={[...]}`. Content is first-party (committed to this repo), so allow it.
const serializeOptions = {
  blockJS: false,
  mdxOptions: { remarkPlugins: [remarkGfm] },
};

export async function MDLoadFile<T>(path: string) {
  const readFile = readFileSync(join(process.cwd(), path), "utf8");

  const fileName = path.split("/").pop() ?? "";

  if (!readFile.trim().startsWith("---")) {
    const mdxSource = await serialize(readFile, serializeOptions);
    const doc: MDXDocument<null> = {
      id: fileName,
      data: null,
      content: mdxSource,
    };
    return doc;
  }

  const readLines = readFile.split("\n");
  readLines.shift();
  const yamlEndIndex = readLines.findIndex((s) => s.trim().startsWith("---"));

  const yamlLines = readLines.slice(0, yamlEndIndex);
  const yamlString = yamlLines.join("\n").replace(/\-\-\-/g, '');
  const data: T = parse(yamlString);

  const contentSource = readLines.slice(yamlEndIndex + 1).join("\n");
  const mdxSource = await serialize(contentSource, serializeOptions);

  const doc: MDXDocument<T> = {
    id: fileName,
    data: data,
    content: mdxSource,
  };
  return doc;
}

export async function MDLoadDir<T>(path: string) {
  // Files matching `*.test.md` are test/scratch content. They're excluded from
  // loading unless INCLUDE_TEST_MD is set (the dev server sets it on boot), so
  // they never ship to production builds while staying easy to preview locally.
  const includeTestMd = !!process.env.INCLUDE_TEST_MD;
  const documentSources = readdirSync(join(process.cwd(), path))
    .filter((document) => includeTestMd || !document.endsWith(".test.md"))
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    );
  const documents = await Promise.all(
    documentSources.map(async (document) => {
      const documentContent = await MDLoadFile<T>(join(path, document));
      return {
        ...documentContent,
      } as MDXDocument<T & { id: string }>;
    })
  );

  return documents;
}
