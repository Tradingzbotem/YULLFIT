import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkSlug from 'remark-slug';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import { unified } from 'unified';
import rehypeStringify from 'rehype-stringify';

export async function mdToHtml(md: string): Promise<string> {
  const file = await unified()
    .use(remark as any)
    .use(remarkGfm as any)
    .use(remarkSlug as any)
    .use(remarkRehype as any, { allowDangerousHtml: true })
    .use(rehypeRaw as any)
    .use(rehypeSlug as any)
    .use(rehypeStringify as any)
    .process(md);
  return String(file);
}
