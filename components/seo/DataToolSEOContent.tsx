import JSONFormatterSEO from './JSONFormatterSEO';
import JSONValidatorSEO from './JSONValidatorSEO';
import JSONMinifierSEO from './JSONMinifierSEO';
import CSVToJSONSEO from './CSVToJSONSEO';
import JSONToCSVSEO from './JSONToCSVSEO';
import XMLFormatterSEO from './XMLFormatterSEO';
import XMLToJSONSEO from './XMLToJSONSEO';
import YAMLToJSONSEO from './YAMLToJSONSEO';
import JSONToYAMLSEO from './JSONToYAMLSEO';
import Base64EncoderDecoderSEO from './Base64EncoderDecoderSEO';
import URLQueryParserSEO from './URLQueryParserSEO';
import TimestampConverterSEO from './TimestampConverterSEO';

interface DataToolSEOContentProps {
  toolSlug: string;
  toolName: string;
}

export default function DataToolSEOContent({ toolSlug, toolName }: DataToolSEOContentProps) {
  const renderSEOContent = () => {
    switch (toolSlug) {
      case 'json-formatter':
        return <JSONFormatterSEO />;
      case 'json-validator':
        return <JSONValidatorSEO />;
      case 'json-minifier':
        return <JSONMinifierSEO />;
      case 'csv-to-json-converter':
        return <CSVToJSONSEO />;
      case 'json-to-csv-converter':
        return <JSONToCSVSEO />;
      case 'xml-formatter':
        return <XMLFormatterSEO />;
      case 'xml-to-json-converter':
        return <XMLToJSONSEO />;
      case 'yaml-to-json-converter':
        return <YAMLToJSONSEO />;
      case 'json-to-yaml-converter':
        return <JSONToYAMLSEO />;
      case 'base64-encoder-decoder':
        return <Base64EncoderDecoderSEO />;
      case 'url-query-parser':
        return <URLQueryParserSEO />;
      case 'timestamp-converter':
        return <TimestampConverterSEO />;
      default:
        return null;
    }
  };

  return <>{renderSEOContent()}</>;
}
