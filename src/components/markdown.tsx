import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Рендер Markdown.
 *
 * react-markdown собирает дерево React-элементов, а не вставляет HTML-строку
 * через dangerouslySetInnerHTML. Это принципиально: HTML из базы не попадает
 * в страницу как разметка, поэтому XSS через содержимое статьи невозможен.
 *
 * remark-gfm добавляет таблицы, списки задач и зачёркивание — то, чего нет
 * в базовом Markdown.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:tracking-[-0.01em] prose-headings:text-foreground prose-h2:text-[2.1rem] prose-h2:leading-tight prose-h3:text-2xl prose-p:text-base prose-p:leading-relaxed prose-p:text-foreground/80 prose-li:text-foreground/80 prose-li:marker:text-primary/70 prose-strong:text-foreground prose-a:text-primary prose-a:underline-offset-4 prose-code:font-mono prose-code:text-primary prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-foreground/15 prose-pre:bg-muted prose-blockquote:border-primary/50 prose-blockquote:text-muted-foreground prose-hr:border-foreground/20">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
