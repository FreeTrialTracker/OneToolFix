import HTMLMinifierSEO from './HTMLMinifierSEO';
import CSSMinifierSEO from './CSSMinifierSEO';
import JavaScriptFormatterSEO from './JavaScriptFormatterSEO';
import { HTMLFormatterSEO, CSSFormatterSEO, JSMinifierSEO } from './CodeToolsSEOComponents';
import { MarkdownToHTMLSEO, HTMLToMarkdownSEO, URLEncoderDecoderSEO, RegexTesterSEO, HTMLEscapeUnescapeSEO, CodeBeautifierSEO } from './CodeToolsSEOComponents2';

interface CodeToolSEOContentProps {
  toolSlug: string;
  toolName: string;
}

export default function CodeToolSEOContent({ toolSlug, toolName }: CodeToolSEOContentProps) {
  const renderSEOContent = () => {
    switch (toolSlug) {
      case 'html-minifier':
        return <HTMLMinifierSEO />;
      case 'css-minifier':
        return <CSSMinifierSEO />;
      case 'javascript-formatter':
        return <JavaScriptFormatterSEO />;
      case 'html-formatter':
        return <HTMLFormatterSEO />;
      case 'css-formatter':
        return <CSSFormatterSEO />;
      case 'js-minifier':
        return <JSMinifierSEO />;
      case 'markdown-to-html':
        return <MarkdownToHTMLSEO />;
      case 'html-to-markdown':
        return <HTMLToMarkdownSEO />;
      case 'url-encoder-decoder':
        return <URLEncoderDecoderSEO />;
      case 'regex-tester':
        return <RegexTesterSEO />;
      case 'html-escape-unescape':
        return <HTMLEscapeUnescapeSEO />;
      case 'code-beautifier':
        return <CodeBeautifierSEO />;
      default:
        return null;
    }
  };

  return <>{renderSEOContent()}</>;
}
