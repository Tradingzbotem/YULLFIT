import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export default function MarkdownRender({ md }: { md: string }) {
  return (
    <div className="prose prose-invert max-w-3xl leading-relaxed">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
        {md}
      </ReactMarkdown>
    </div>
  );
}


