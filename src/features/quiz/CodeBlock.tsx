import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

SyntaxHighlighter.registerLanguage('tsx', tsx);

export const CodeBlock = ({ code }: { code: string }) => (
  <SyntaxHighlighter
    language="tsx"
    style={oneDark}
    PreTag="div"
    customStyle={{ margin: 0 }}
  >
    {code}
  </SyntaxHighlighter>
);
