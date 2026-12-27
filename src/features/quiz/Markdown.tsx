import ReactMarkdown from 'react-markdown';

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
    }}
  >
    {children}
  </ReactMarkdown>
);
