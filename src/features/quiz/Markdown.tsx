import ReactMarkdown from 'react-markdown';
import { CodeBlock } from './CodeBlock';

export const Markdown = ({
  children,
  inline = false,
}: {
  children: string;
  inline?: boolean;
}) => (
  <ReactMarkdown
    components={{
      p: ({ children }) =>
        inline ? <span>{children}</span> : <p>{children}</p>,
      pre: ({ children }) => (
        <pre className="bg-muted my-2 p-3 rounded-md overflow-x-auto text-sm">
          {children}
        </pre>
      ),
      code: ({ className, children }) =>
        className?.startsWith('language-') ? (
          <CodeBlock code={String(children).replace(/\n$/, '')} />
        ) : (
          <code className="bg-muted px-1 rounded">{children}</code>
        ),
    }}
  >
    {children}
  </ReactMarkdown>
);
