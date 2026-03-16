import { Tool } from './toolTypes';

function removeMarkdownFormatting(input: string): string {
  let text = input;

  text = text.replace(/```[\s\S]*?```/g, (match) => {
    return match.replace(/```.*?\n/g, '').replace(/```/g, '');
  });

  text = text.replace(/^#{1,6}\s+(.*)$/gm, '$1');
  text = text.replace(/\*\*\*(.*?)\*\*\*/g, '$1');
  text = text.replace(/\*\*(.*?)\*\*/g, '$1');
  text = text.replace(/\*(.*?)\*/g, '$1');
  text = text.replace(/\_\_\_(.*?)\_\_\_/g, '$1');
  text = text.replace(/\_\_(.*?)\_\_/g, '$1');
  text = text.replace(/\_(.*?)\_/g, '$1');
  text = text.replace(/\~\~(.*?)\~\~/g, '$1');
  text = text.replace(/`(.*?)`/g, '$1');
  text = text.replace(/^>\s+(.*)$/gm, '$1');
  text = text.replace(/\[(.*?)\]\((.*?)\)/g, '$1');
  text = text.replace(/!\[(.*?)\]\((.*?)\)/g, '$1');
  text = text.replace(/^\s*[-*+]\s+/gm, '');
  text = text.replace(/^\s*\d+\.\s+/gm, '');
  text = text.replace(/^[-*_]{3,}$/gm, '');
  text = text.replace(/\n{3,}/g, '\n\n');

  return text.trim();
}

function unicodeBoldTextGenerator(input: string): string {
  const boldMap: { [key: string]: string } = {
    'A': '𝗔', 'B': '𝗕', 'C': '𝗖', 'D': '𝗗', 'E': '𝗘', 'F': '𝗙', 'G': '𝗚', 'H': '𝗛',
    'I': '𝗜', 'J': '𝗝', 'K': '𝗞', 'L': '𝗟', 'M': '𝗠', 'N': '𝗡', 'O': '𝗢', 'P': '𝗣',
    'Q': '𝗤', 'R': '𝗥', 'S': '𝗦', 'T': '𝗧', 'U': '𝗨', 'V': '𝗩', 'W': '𝗪', 'X': '𝗫',
    'Y': '𝗬', 'Z': '𝗭',
    'a': '𝗮', 'b': '𝗯', 'c': '𝗰', 'd': '𝗱', 'e': '𝗲', 'f': '𝗳', 'g': '𝗴', 'h': '𝗵',
    'i': '𝗶', 'j': '𝗷', 'k': '𝗸', 'l': '𝗹', 'm': '𝗺', 'n': '𝗻', 'o': '𝗼', 'p': '𝗽',
    'q': '𝗾', 'r': '𝗿', 's': '𝘀', 't': '𝘁', 'u': '𝘂', 'v': '𝘃', 'w': '𝘄', 'x': '𝘅',
    'y': '𝘆', 'z': '𝘇',
    '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳',
    '8': '𝟴', '9': '𝟵'
  };

  return input.split('').map(char => boldMap[char] || char).join('');
}

function textSpacingFixer(input: string): string {
  return input.replace(/\n{3,}/g, '\n\n');
}

function smartQuoteConverter(input: string): string {
  let text = input;
  text = text.replace(/[""]/g, '"');
  text = text.replace(/['']/g, "'");
  return text;
}

function removeLineBreaks(input: string): string {
  return input.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
}

function duplicateLineRemover(input: string): string {
  const lines = input.split('\n');
  const seen = new Set<string>();
  const result: string[] = [];

  for (const line of lines) {
    if (!seen.has(line)) {
      seen.add(line);
      result.push(line);
    }
  }

  return result.join('\n');
}

function characterCounter(input: string) {
  const chars = input.length;
  const charsNoSpaces = input.replace(/\s/g, '').length;
  const spaces = chars - charsNoSpaces;
  const lines = input.split('\n').length;
  const words = input.trim().split(/\s+/).filter(w => w.length > 0).length;

  let twitterStatus = '';
  if (chars === 0) {
    twitterStatus = 'Empty';
  } else if (chars <= 280) {
    twitterStatus = `${280 - chars} characters remaining`;
  } else {
    twitterStatus = `${chars - 280} characters over limit`;
  }

  return {
    type: 'stats' as const,
    data: [
      { label: 'Characters', value: chars },
      { label: 'Characters (no spaces)', value: charsNoSpaces },
      { label: 'Spaces', value: spaces },
      { label: 'Words', value: words },
      { label: 'Lines', value: lines },
      { label: 'Twitter/X Status', value: twitterStatus }
    ],
    copyText: `Characters: ${chars}\nCharacters (no spaces): ${charsNoSpaces}\nSpaces: ${spaces}\nWords: ${words}\nLines: ${lines}\nTwitter/X: ${twitterStatus}`
  };
}

function wordCounter(input: string) {
  const words = input.trim().split(/\s+/).filter(w => w.length > 0);
  const chars = input.length;
  const charsNoSpaces = input.replace(/\s/g, '').length;
  const paragraphs = input.split(/\n\n+/).filter(p => p.trim().length > 0).length;
  const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const readingTime = Math.ceil(words.length / 200);

  return {
    type: 'stats' as const,
    data: [
      { label: 'Words', value: words.length },
      { label: 'Characters', value: chars },
      { label: 'Characters (no spaces)', value: charsNoSpaces },
      { label: 'Paragraphs', value: paragraphs },
      { label: 'Sentences', value: sentences },
      { label: 'Reading Time', value: `${readingTime} min` }
    ],
    copyText: `Words: ${words.length}\nCharacters: ${chars}\nCharacters (no spaces): ${charsNoSpaces}\nParagraphs: ${paragraphs}\nSentences: ${sentences}\nReading Time: ${readingTime} minutes`
  };
}

function textCaseConverter(input: string): string {
  const toTitleCase = (str: string) => {
    return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
  };

  const toSentenceCase = (str: string) => {
    return str.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
  };

  const toAlternatingCase = (str: string) => {
    return str.split('').map((char, i) => i % 2 === 0 ? char.toLowerCase() : char.toUpperCase()).join('');
  };

  const lines = [
    `UPPERCASE:\n${input.toUpperCase()}`,
    `\nlowercase:\n${input.toLowerCase()}`,
    `\nTitle Case:\n${toTitleCase(input)}`,
    `\nSentence case:\n${toSentenceCase(input)}`,
    `\naLtErNaTiNg CaSe:\n${toAlternatingCase(input)}`
  ];

  return lines.join('\n');
}

function jsonValidator(input: string): string {
  try {
    JSON.parse(input);
    return 'Valid JSON\n\nYour JSON is properly structured and contains no syntax errors.';
  } catch (error) {
    const err = error as Error;
    return `Invalid JSON\n\nError: ${err.message}\n\nPlease check your JSON syntax and try again.`;
  }
}

function jsonFormatter(input: string): string {
  try {
    const parsed = JSON.parse(input);
    return JSON.stringify(parsed, null, 2);
  } catch (error) {
    return 'Invalid JSON input.\n\nPlease ensure your input is valid JSON format.';
  }
}

function jsonMinifier(input: string): string {
  try {
    const parsed = JSON.parse(input);
    return JSON.stringify(parsed);
  } catch (error) {
    return 'Invalid JSON input.\n\nPlease ensure your input is valid JSON format.';
  }
}

function cleanAiText(input: string): string {
  let text = removeMarkdownFormatting(input);
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/\s+/g, ' ');
  text = text.replace(/\n /g, '\n');
  text = text.replace(/ \n/g, '\n');
  text = text.replace(/[^\x00-\x7F]/g, (char) => {
    if (char === '\n' || char === '\r' || char === '\t') return char;
    return '';
  });
  return text.trim();
}

function aiParagraphCleaner(input: string): string {
  let text = removeMarkdownFormatting(input);
  const paragraphs = text.split(/\n\n+/);
  const formatted = paragraphs
    .map(p => p.trim().replace(/\n/g, ' ').replace(/\s+/g, ' '))
    .filter(p => p.length > 0)
    .join('\n\n');
  return formatted;
}

function aiBulletPointFixer(input: string): string {
  let text = removeMarkdownFormatting(input);
  text = text.replace(/^\s*[-*+]\s+/gm, '');
  text = text.replace(/^\s*\d+\.\s+/gm, '');
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function aiEssayFormatter(input: string): string {
  let text = removeMarkdownFormatting(input);
  const paragraphs = text.split(/\n\n+/);
  const formatted = paragraphs
    .map(p => p.trim().replace(/\n/g, ' ').replace(/\s+/g, ' '))
    .filter(p => p.length > 0)
    .join('\n\n');
  return formatted;
}

function aiMarkdownRemover(input: string): string {
  return removeMarkdownFormatting(input);
}

function aiTextHumanizer(input: string): string {
  let text = input;
  text = text.replace(/\bI would be\b/g, "I'd be");
  text = text.replace(/\bIt is\b/g, "It's");
  text = text.replace(/\bYou will\b/g, "You'll");
  text = text.replace(/\bWe will\b/g, "We'll");
  text = text.replace(/\bThey will\b/g, "They'll");
  text = text.replace(/\bwould be happy to assist you\b/gi, "would be happy to help");
  text = text.replace(/\bFurthermore,\b/g, "Also,");
  text = text.replace(/\bHowever,\b/g, "But,");
  text = text.replace(/\bTherefore,\b/g, "So,");
  text = text.replace(/\bone must\b/g, "you should");
  text = text.replace(/\bit is advisable\b/g, "it's a good idea");
  text = text.replace(/\bit is important to note that\b/gi, "remember that");
  return text;
}

function aiLineBreakFixer(input: string): string {
  let text = input;
  text = text.replace(/([a-z,])\n([a-z])/g, '$1 $2');
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function aiCopyCleaner(input: string): string {
  let text = removeMarkdownFormatting(input);
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/\s+/g, ' ');
  text = text.replace(/\n /g, '\n');
  text = text.replace(/ \n/g, '\n');
  return text.trim();
}

function aiTextSimplifier(input: string): string {
  let text = input;
  text = text.replace(/\butilize\b/gi, "use");
  text = text.replace(/\bassist\b/gi, "help");
  text = text.replace(/\bpurchase\b/gi, "buy");
  text = text.replace(/\bcommence\b/gi, "start");
  text = text.replace(/\bterminate\b/gi, "end");
  text = text.replace(/\bdemonstrate\b/gi, "show");
  text = text.replace(/\bfacilitate\b/gi, "help");
  text = text.replace(/\bimperative\b/gi, "important");
  text = text.replace(/\bmultifaceted\b/gi, "complex");
  text = text.replace(/\bcomprehend\b/gi, "understand");
  text = text.replace(/\bin order to\b/g, "to");
  text = text.replace(/\bdue to the fact that\b/g, "because");
  text = text.replace(/\bat this point in time\b/g, "now");
  return text;
}

function facebookTextFormatter(input: string): string {
  let text = removeMarkdownFormatting(input);
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/\s+/g, ' ');
  text = text.replace(/\n /g, '\n');
  text = text.replace(/ \n/g, '\n');
  return text.trim();
}

function instagramCaptionFormatter(input: string): string {
  let text = removeMarkdownFormatting(input);
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/\n{2}/g, '\n.\n');
  return text.trim();
}

function linkedinPostFormatter(input: string): string {
  let text = removeMarkdownFormatting(input);
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function redditPostFormatter(input: string): string {
  let text = input;
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function youtubeDescriptionFormatter(input: string): string {
  let text = input;
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function slugGenerator(input: string): string {
  let slug = input.toLowerCase();
  slug = slug.replace(/[^a-z0-9\s-]/g, '');
  slug = slug.replace(/\s+/g, '-');
  slug = slug.replace(/-+/g, '-');
  slug = slug.replace(/^-+|-+$/g, '');

  const stopWords = ['a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by'];
  const words = slug.split('-');
  const filtered = words.filter((word, index) => index === 0 || !stopWords.includes(word));

  return `URL Slug:\n${slug}\n\nWithout Stop Words:\n${filtered.join('-')}`;
}

function metaDescriptionGenerator(input: string): string {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    return 'Please enter content to generate a meta description.';
  }

  const length = trimmed.length;
  if (length <= 160) {
    return `<meta name="description" content="${trimmed}">`;
  }

  const shortened = trimmed.substring(0, 157) + '...';
  return `<meta name="description" content="${shortened}">\n\nNote: Your input was ${length} characters. Shortened to 160 characters.`;
}

function titleTagGenerator(input: string): string {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    return 'Please enter a title.';
  }

  const length = trimmed.length;
  if (length <= 60) {
    return `<title>${trimmed}</title>`;
  }

  const shortened = trimmed.substring(0, 57) + '...';
  return `<title>${shortened}</title>\n\nNote: Your input was ${length} characters. Shortened to 60 characters.`;
}

function removeExtraSpaces(input: string): string {
  let text = input;
  text = text.replace(/ {2,}/g, ' ');
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/\t+/g, ' ');
  return text.trim();
}

function cleanCopiedText(input: string): string {
  let text = input;
  text = text.replace(/ {2,}/g, ' ');
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/\t+/g, ' ');
  text = text.replace(/[^\x00-\x7F\n\r\t]/g, '');
  return text.trim();
}

function paragraphReformatter(input: string): string {
  const paragraphs = input.split(/\n\n+/);
  const formatted = paragraphs
    .map(p => p.trim().replace(/\n/g, ' ').replace(/\s+/g, ' '))
    .filter(p => p.length > 0)
    .join('\n\n');
  return formatted;
}

function sentenceCapitalizer(input: string): string {
  return input.replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
}

function base64EncoderDecoder(input: string): string {
  const trimmed = input.trim();

  const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
  const isBase64 = base64Regex.test(trimmed) && trimmed.length > 10;

  if (isBase64) {
    try {
      const decoded = atob(trimmed);
      return `Decoded:\n${decoded}`;
    } catch {
      const encoded = btoa(trimmed);
      return `Encoded:\n${encoded}`;
    }
  } else {
    const encoded = btoa(trimmed);
    return `Encoded:\n${encoded}`;
  }
}

function markdownToHtml(input: string): string {
  let html = input;

  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
  html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/gim, '<em>$1</em>');
  html = html.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>');
  html = html.replace(/\n\n/g, '</p><p>');
  html = html.replace(/\n/g, '<br>');
  html = `<p>${html}</p>`;

  return html;
}

function textCompare(input: string): string {
  const parts = input.split('---COMPARE---');

  if (parts.length !== 2) {
    return 'Please separate your two texts with ---COMPARE---\n\nExample:\nText A content\n---COMPARE---\nText B content';
  }

  const textA = parts[0].trim().split('\n');
  const textB = parts[1].trim().split('\n');

  const maxLines = Math.max(textA.length, textB.length);
  const differences: string[] = [];

  for (let i = 0; i < maxLines; i++) {
    const lineA = textA[i] || '';
    const lineB = textB[i] || '';

    if (lineA !== lineB) {
      differences.push(`Line ${i + 1}:`);
      if (lineA && !lineB) {
        differences.push(`  REMOVED: ${lineA}`);
      } else if (!lineA && lineB) {
        differences.push(`  ADDED: ${lineB}`);
      } else {
        differences.push(`  BEFORE: ${lineA}`);
        differences.push(`  AFTER: ${lineB}`);
      }
    }
  }

  if (differences.length === 0) {
    return 'No differences found. Both texts are identical.';
  }

  return `Found ${differences.length / 2} differences:\n\n${differences.join('\n')}`;
}

function serpPreviewTool(input: string): string {
  const lines = input.split('\n');
  let title = '';
  let description = '';
  let url = '';

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('Title:')) {
      title = trimmed.substring(6).trim();
    } else if (trimmed.startsWith('Description:')) {
      description = trimmed.substring(12).trim();
    } else if (trimmed.startsWith('URL:')) {
      url = trimmed.substring(4).trim();
    }
  });

  if (!title || !description) {
    return 'Please provide:\n\nTitle: Your page title\nDescription: Your meta description\nURL: https://example.com/page';
  }

  const displayTitle = title.length > 60 ? title.substring(0, 57) + '...' : title;
  const displayDesc = description.length > 160 ? description.substring(0, 157) + '...' : description;
  const displayUrl = url || 'https://example.com';

  return `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nGOOGLE SEARCH PREVIEW\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${displayUrl}\n\n${displayTitle}\n\n${displayDesc}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nTitle Length: ${title.length}/60 characters\nDescription Length: ${description.length}/160 characters`;
}

function titleTagLengthChecker(input: string) {
  const length = input.trim().length;
  let status = '';
  let message = '';

  if (length === 0) {
    status = 'Empty';
    message = 'Please enter a title tag to check.';
  } else if (length < 30) {
    status = 'Too Short';
    message = 'Title tags under 30 characters may not be descriptive enough. Consider adding more relevant keywords.';
  } else if (length >= 30 && length <= 60) {
    status = 'Good';
    message = 'Title tag length is within the recommended range. It should display fully in search results.';
  } else {
    status = 'Too Long';
    message = 'Title tags over 60 characters may be truncated in search results. Consider shortening to fit within 60 characters.';
  }

  return {
    type: 'stats' as const,
    data: [
      { label: 'Character Count', value: length },
      { label: 'Status', value: status },
      { label: 'Recommendation', value: message }
    ],
    copyText: `Character Count: ${length}\nStatus: ${status}\n${message}`
  };
}

function metaDescriptionLengthChecker(input: string) {
  const length = input.trim().length;
  let status = '';
  let message = '';

  if (length === 0) {
    status = 'Empty';
    message = 'Please enter a meta description to check.';
  } else if (length < 70) {
    status = 'Too Short';
    message = 'Meta descriptions under 70 characters may not provide enough information. Consider expanding to 120-160 characters.';
  } else if (length >= 70 && length <= 160) {
    status = 'Good';
    message = 'Meta description length is within the recommended range. It should display fully in search results.';
  } else {
    status = 'Too Long';
    message = 'Meta descriptions over 160 characters may be truncated in search results. Consider shortening to fit within 160 characters.';
  }

  return {
    type: 'stats' as const,
    data: [
      { label: 'Character Count', value: length },
      { label: 'Status', value: status },
      { label: 'Recommendation', value: message }
    ],
    copyText: `Character Count: ${length}\nStatus: ${status}\n${message}`
  };
}

function openGraphTagPreview(input: string): string {
  const ogTitleMatch = input.match(/og:title["'\s]*content=["']([^"']+)["']/i) ||
                       input.match(/property=["']og:title["'][\s]+content=["']([^"']+)["']/i);
  const ogDescMatch = input.match(/og:description["'\s]*content=["']([^"']+)["']/i) ||
                      input.match(/property=["']og:description["'][\s]+content=["']([^"']+)["']/i);
  const ogUrlMatch = input.match(/og:url["'\s]*content=["']([^"']+)["']/i) ||
                     input.match(/property=["']og:url["'][\s]+content=["']([^"']+)["']/i);
  const ogImageMatch = input.match(/og:image["'\s]*content=["']([^"']+)["']/i) ||
                       input.match(/property=["']og:image["'][\s]+content=["']([^"']+)["']/i);

  const title = ogTitleMatch ? ogTitleMatch[1] : 'Not found';
  const description = ogDescMatch ? ogDescMatch[1] : 'Not found';
  const url = ogUrlMatch ? ogUrlMatch[1] : 'Not found';
  const image = ogImageMatch ? ogImageMatch[1] : 'Not found';

  return `Open Graph Preview:\n\nTitle: ${title}\n\nDescription: ${description}\n\nURL: ${url}\n\nImage: ${image}`;
}

function htmlMinifier(input: string): string {
  let html = input;

  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/>\s+</g, '><');
  html = html.replace(/\s{2,}/g, ' ');
  html = html.trim();

  return html;
}

function canonicalTagChecker(input: string): string {
  const canonicalMatch = input.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i) ||
                         input.match(/<link\s+href=["']([^"']+)["']\s+rel=["']canonical["']/i);

  if (canonicalMatch) {
    return `Canonical URL Found:\n\n${canonicalMatch[1]}\n\nStatus: Your page has a canonical tag specified.`;
  } else {
    return `Canonical URL: Not found\n\nStatus: No canonical tag detected in the provided HTML.\n\nConsider adding a canonical tag to specify the preferred URL for this page.`;
  }
}

function robotsTxtGenerator(input: string): string {
  const trimmedInput = input.trim();

  if (!trimmedInput) {
    return `User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml`;
  }

  const domainMatch = trimmedInput.match(/^(https?:\/\/)?([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);

  if (domainMatch) {
    const domain = domainMatch[2];
    const protocol = domainMatch[1] || 'https://';
    return `User-agent: *\nAllow: /\n\nSitemap: ${protocol}${domain}/sitemap.xml`;
  }

  return `User-agent: *\nAllow: /\n\n${trimmedInput}`;
}

function sitemapXmlHelper(input: string): string {
  const lines = input.split('\n').map(line => line.trim()).filter(line => line.length > 0);

  const validUrls = lines.filter(line => {
    try {
      new URL(line);
      return true;
    } catch {
      return line.startsWith('http://') || line.startsWith('https://');
    }
  });

  if (validUrls.length === 0) {
    return 'No valid URLs found.\n\nPlease enter one URL per line.\n\nExample:\nhttps://example.com/\nhttps://example.com/about\nhttps://example.com/contact';
  }

  const urlEntries = validUrls.map(url => `  <url>\n    <loc>${url}</loc>\n  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`;
}

function metaTagGenerator(input: string): string {
  const lines = input.split('\n');
  let title = '';
  let description = '';
  let canonical = '';
  let ogTitle = '';
  let ogDescription = '';

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('Title:')) {
      title = trimmed.substring(6).trim();
    } else if (trimmed.startsWith('Description:')) {
      description = trimmed.substring(12).trim();
    } else if (trimmed.startsWith('Canonical:')) {
      canonical = trimmed.substring(10).trim();
    } else if (trimmed.startsWith('OG Title:')) {
      ogTitle = trimmed.substring(9).trim();
    } else if (trimmed.startsWith('OG Description:')) {
      ogDescription = trimmed.substring(15).trim();
    }
  });

  let output = '';

  if (title) {
    output += `<title>${title}</title>\n`;
  }

  if (description) {
    output += `<meta name="description" content="${description}">\n`;
  }

  if (canonical) {
    output += `<link rel="canonical" href="${canonical}">\n`;
  }

  if (ogTitle) {
    output += `<meta property="og:title" content="${ogTitle}">\n`;
  }

  if (ogDescription) {
    output += `<meta property="og:description" content="${ogDescription}">\n`;
  }

  if (!output) {
    return 'No meta tags generated.\n\nPlease use this format:\n\nTitle: Your Page Title\nDescription: Your meta description\nCanonical: https://example.com/page\nOG Title: Your OG Title\nOG Description: Your OG Description';
  }

  return output.trim();
}

function robotsMetaTagGenerator(input: string): string {
  const trimmed = input.trim().toLowerCase();

  if (!trimmed) {
    return 'Robots Meta Tag Generator\n\nEnter directives:\n- index (allow indexing)\n- noindex (prevent indexing)\n- follow (follow links)\n- nofollow (do not follow links)\n- noarchive (prevent caching)\n- nosnippet (prevent snippets)\n\nExample: noindex, nofollow';
  }

  const directives: string[] = [];

  if (trimmed.includes('noindex')) {
    directives.push('noindex');
  } else if (trimmed.includes('index')) {
    directives.push('index');
  }

  if (trimmed.includes('nofollow')) {
    directives.push('nofollow');
  } else if (trimmed.includes('follow')) {
    directives.push('follow');
  }

  if (trimmed.includes('noarchive')) {
    directives.push('noarchive');
  }

  if (trimmed.includes('nosnippet')) {
    directives.push('nosnippet');
  }

  if (trimmed.includes('noimageindex')) {
    directives.push('noimageindex');
  }

  if (trimmed.includes('none')) {
    directives.push('none');
  }

  if (trimmed.includes('all')) {
    directives.push('all');
  }

  if (directives.length === 0) {
    return 'No valid robots directives found.\n\nCommon directives:\n- index, follow (default - allow everything)\n- noindex, nofollow (block indexing and following links)\n- noarchive (prevent caching)\n- nosnippet (prevent search result snippets)';
  }

  const content = directives.join(', ');

  return `<meta name="robots" content="${content}">\n\nDirectives: ${content}\n\nCommon combinations:\n- index, follow: Allow indexing and following links (default)\n- noindex, nofollow: Block both indexing and link following\n- noarchive: Prevent cached copies in search results\n- nosnippet: Prevent text snippets in search results`;
}

function canonicalTagGenerator(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'Canonical Tag Generator\n\nEnter the canonical URL for this page.\n\nExample:\nhttps://example.com/page';
  }

  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return 'Invalid URL. Please provide a complete URL starting with http:// or https://\n\nExample:\nhttps://example.com/page';
  }

  return `<link rel="canonical" href="${trimmed}">\n\nThis tag tells search engines that ${trimmed} is the preferred version of this page.\n\nUse cases:\n- Prevent duplicate content issues\n- Consolidate ranking signals for similar pages\n- Specify preferred URL when content is accessible via multiple URLs\n- Manage URL parameters and session IDs`;
}

function htmlMetaTagExtractor(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'HTML Meta Tag Extractor\n\nPaste HTML to extract:\n- Title\n- Meta Description\n- Canonical URL\n- Robots\n- Open Graph Tags\n- Twitter Tags';
  }

  const results: string[] = [];

  // Extract title
  const titleMatch = trimmed.match(/<title[^>]*>(.*?)<\/title>/i);
  if (titleMatch) {
    results.push(`Title: ${titleMatch[1]}`);
  }

  // Extract meta description
  const descMatch = trimmed.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i);
  if (descMatch) {
    results.push(`Description: ${descMatch[1]}`);
  }

  // Extract canonical
  const canonicalMatch = trimmed.match(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/i);
  if (canonicalMatch) {
    results.push(`Canonical: ${canonicalMatch[1]}`);
  }

  // Extract robots
  const robotsMatch = trimmed.match(/<meta\s+name=["']robots["']\s+content=["'](.*?)["']/i);
  if (robotsMatch) {
    results.push(`Robots: ${robotsMatch[1]}`);
  }

  // Extract Open Graph tags
  const ogRegex = /<meta\s+property=["']og:([^"']+)["']\s+content=["'](.*?)["']/gi;
  const ogTags: string[] = [];
  let ogMatch;
  while ((ogMatch = ogRegex.exec(trimmed)) !== null) {
    ogTags.push(`  og:${ogMatch[1]}: ${ogMatch[2]}`);
  }
  if (ogTags.length > 0) {
    results.push(`\nOpen Graph Tags:\n${ogTags.join('\n')}`);
  }

  // Extract Twitter tags
  const twitterRegex = /<meta\s+name=["']twitter:([^"']+)["']\s+content=["'](.*?)["']/gi;
  const twitterTags: string[] = [];
  let twitterMatch;
  while ((twitterMatch = twitterRegex.exec(trimmed)) !== null) {
    twitterTags.push(`  twitter:${twitterMatch[1]}: ${twitterMatch[2]}`);
  }
  if (twitterTags.length > 0) {
    results.push(`\nTwitter Tags:\n${twitterTags.join('\n')}`);
  }

  if (results.length === 0) {
    return 'No meta tags found in the provided HTML.\n\nMake sure to paste valid HTML containing meta tags.';
  }

  return results.join('\n');
}

function htmlLinkExtractor(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'HTML Link Extractor\n\nPaste HTML to extract:\n- All links\n- Internal links\n- External links\n- Anchor text\n\nExample:\n<a href="/about">About</a>\n<a href="https://example.com">External</a>';
  }

  const linkRegex = /<a\s+[^>]*href=["']([^"']*)["'][^>]*>(.*?)<\/a>/gi;
  const internalLinks: string[] = [];
  const externalLinks: string[] = [];
  let linkMatch;

  while ((linkMatch = linkRegex.exec(trimmed)) !== null) {
    const url = linkMatch[1];
    const anchorText = linkMatch[2].replace(/<[^>]*>/g, '').trim();
    const linkInfo = `${url} – ${anchorText || '(no anchor text)'}`;

    if (url.startsWith('http://') || url.startsWith('https://')) {
      externalLinks.push(linkInfo);
    } else {
      internalLinks.push(linkInfo);
    }
  }

  if (internalLinks.length === 0 && externalLinks.length === 0) {
    return 'No links found in the provided HTML.\n\nMake sure to paste valid HTML containing <a> tags.';
  }

  const results: string[] = [];

  if (internalLinks.length > 0) {
    results.push(`Internal Links (${internalLinks.length}):\n${internalLinks.map(link => `  ${link}`).join('\n')}`);
  }

  if (externalLinks.length > 0) {
    results.push(`\nExternal Links (${externalLinks.length}):\n${externalLinks.map(link => `  ${link}`).join('\n')}`);
  }

  return results.join('\n');
}

function imageAltTextChecker(input: string) {
  const length = input.trim().length;
  let status = '';
  let message = '';

  if (length === 0) {
    status = 'Missing';
    message = 'Alt text is required for accessibility. Add a descriptive alt attribute to your image.';
  } else if (length < 5) {
    status = 'Too Short';
    message = 'Alt text should be more descriptive. Aim for 5-125 characters that accurately describe the image content.';
  } else if (length >= 5 && length <= 125) {
    status = 'Good';
    message = 'Alt text length is appropriate. Make sure it accurately describes the image for screen reader users.';
  } else {
    status = 'May Be Too Long';
    message = 'Alt text over 125 characters may be excessive. Consider condensing to essential information only.';
  }

  return {
    type: 'stats' as const,
    data: [
      { label: 'Character Count', value: length },
      { label: 'Status', value: status },
      { label: 'Recommendation', value: message }
    ],
    copyText: `Character Count: ${length}\nStatus: ${status}\n${message}`
  };
}

function imageFileSizeConverter(input: string): string {
  const trimmed = input.trim().toUpperCase();

  let bytes = 0;
  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(BYTES?|KB|MB|GB)?$/i);

  if (!match) {
    return 'Invalid input.\n\nPlease enter a file size in one of these formats:\n\n2048\n2048 KB\n2 MB\n1.5 GB';
  }

  const value = parseFloat(match[1]);
  const unit = (match[2] || 'BYTES').toUpperCase();

  if (unit === 'BYTES' || unit === 'BYTE') {
    bytes = value;
  } else if (unit === 'KB') {
    bytes = value * 1024;
  } else if (unit === 'MB') {
    bytes = value * 1024 * 1024;
  } else if (unit === 'GB') {
    bytes = value * 1024 * 1024 * 1024;
  }

  const kb = bytes / 1024;
  const mb = bytes / (1024 * 1024);
  const gb = bytes / (1024 * 1024 * 1024);

  return `File Size Conversions:\n\nBytes: ${bytes.toLocaleString()}\nKilobytes (KB): ${kb.toFixed(2)}\nMegabytes (MB): ${mb.toFixed(2)}\nGigabytes (GB): ${gb.toFixed(4)}`;
}

function imageDimensionChecker(input: string) {
  const trimmed = input.trim();
  const match = trimmed.match(/^(\d+)\s*[x×X]\s*(\d+)$/);

  if (!match) {
    return {
      type: 'stats' as const,
      data: [
        { label: 'Error', value: 'Invalid format' },
        { label: 'Expected Format', value: '1200x630 or 1920 x 1080' }
      ],
      copyText: 'Invalid input format. Use format like: 1200x630'
    };
  }

  const width = parseInt(match[1]);
  const height = parseInt(match[2]);

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const divisor = gcd(width, height);
  const aspectWidth = width / divisor;
  const aspectHeight = height / divisor;
  const aspectRatio = `${aspectWidth}:${aspectHeight}`;

  let orientation = 'Square';
  if (width > height) {
    orientation = 'Landscape';
  } else if (height > width) {
    orientation = 'Portrait';
  }

  return {
    type: 'stats' as const,
    data: [
      { label: 'Width', value: `${width}px` },
      { label: 'Height', value: `${height}px` },
      { label: 'Aspect Ratio', value: aspectRatio },
      { label: 'Orientation', value: orientation }
    ],
    copyText: `Width: ${width}px\nHeight: ${height}px\nAspect Ratio: ${aspectRatio}\nOrientation: ${orientation}`
  };
}

function cssMinifier(input: string): string {
  let css = input;

  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  css = css.replace(/\s*{\s*/g, '{');
  css = css.replace(/\s*}\s*/g, '}');
  css = css.replace(/\s*:\s*/g, ':');
  css = css.replace(/\s*;\s*/g, ';');
  css = css.replace(/\s*,\s*/g, ',');
  css = css.replace(/\s+/g, ' ');
  css = css.replace(/;\s*}/g, '}');
  css = css.trim();

  return css;
}

function javascriptFormatter(input: string): string {
  let js = input;

  js = js.replace(/\s+/g, ' ');
  js = js.replace(/\s*{\s*/g, ' {\n  ');
  js = js.replace(/\s*}\s*/g, '\n}\n');
  js = js.replace(/;\s*/g, ';\n');
  js = js.replace(/,\s*/g, ', ');
  js = js.trim();

  return js;
}

function htmlFormatter(input: string): string {
  let html = input;

  html = html.replace(/>\s*</g, '>\n<');

  let indented = '';
  let indent = 0;
  const lines = html.split('\n');

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('</')) {
      indent = Math.max(0, indent - 2);
    }

    indented += ' '.repeat(indent) + trimmed + '\n';

    if (trimmed.startsWith('<') && !trimmed.startsWith('</') && !trimmed.endsWith('/>') && !trimmed.includes('</')) {
      indent += 2;
    }
  }

  return indented.trim();
}

function cssFormatter(input: string): string {
  let css = input;

  css = css.replace(/\s*{\s*/g, ' {\n  ');
  css = css.replace(/\s*}\s*/g, '\n}\n\n');
  css = css.replace(/;\s*/g, ';\n  ');
  css = css.replace(/,\s*/g, ',\n');
  css = css.trim();

  return css;
}

function jsMinifier(input: string): string {
  let js = input;

  js = js.replace(/\/\/.*$/gm, '');
  js = js.replace(/\/\*[\s\S]*?\*\//g, '');
  js = js.replace(/\s+/g, ' ');
  js = js.replace(/\s*([{}();:,=<>!+\-*/%&|^~?])\s*/g, '$1');
  js = js.trim();

  return js;
}

function htmlToMarkdown(input: string): string {
  let md = input;

  md = md.replace(/<h1>(.*?)<\/h1>/gi, '# $1\n\n');
  md = md.replace(/<h2>(.*?)<\/h2>/gi, '## $1\n\n');
  md = md.replace(/<h3>(.*?)<\/h3>/gi, '### $1\n\n');
  md = md.replace(/<strong>(.*?)<\/strong>/gi, '**$1**');
  md = md.replace(/<b>(.*?)<\/b>/gi, '**$1**');
  md = md.replace(/<em>(.*?)<\/em>/gi, '*$1*');
  md = md.replace(/<i>(.*?)<\/i>/gi, '*$1*');
  md = md.replace(/<a\s+(?:[^>]*?\s+)?href=["']([^"']*)["'][^>]*>(.*?)<\/a>/gi, '[$2]($1)');
  md = md.replace(/<br\s*\/?>/gi, '\n');
  md = md.replace(/<p>(.*?)<\/p>/gi, '$1\n\n');
  md = md.replace(/<[^>]+>/g, '');
  md = md.replace(/\n{3,}/g, '\n\n');

  return md.trim();
}

function urlEncoderDecoder(input: string): string {
  const trimmed = input.trim();

  const encodedPattern = /%[0-9A-F]{2}/i;
  const isEncoded = encodedPattern.test(trimmed);

  if (isEncoded) {
    try {
      const decoded = decodeURIComponent(trimmed);
      return `Decoded:\n${decoded}`;
    } catch {
      const encoded = encodeURIComponent(trimmed);
      return `Encoded:\n${encoded}`;
    }
  } else {
    const encoded = encodeURIComponent(trimmed);
    return `Encoded:\n${encoded}`;
  }
}

function regexTester(input: string): string {
  const parts = input.split('---REGEX---');

  if (parts.length !== 2) {
    return 'Please separate your regex pattern and test text with ---REGEX---\n\nExample:\n/[a-z]+/gi\n---REGEX---\nTest text to match against';
  }

  const patternText = parts[0].trim();
  const testText = parts[1].trim();

  try {
    const patternMatch = patternText.match(/^\/(.*)\/([gimuy]*)$/);
    let regex: RegExp;

    if (patternMatch) {
      regex = new RegExp(patternMatch[1], patternMatch[2]);
    } else {
      regex = new RegExp(patternText, 'g');
    }

    const matches = testText.match(regex);

    if (!matches || matches.length === 0) {
      return `No matches found.\n\nPattern: ${patternText}\nText: ${testText}`;
    }

    return `Found ${matches.length} match(es):\n\n${matches.map((m, i) => `Match ${i + 1}: ${m}`).join('\n')}\n\nPattern: ${patternText}`;
  } catch (error) {
    const err = error as Error;
    return `Invalid regex pattern.\n\nError: ${err.message}\n\nPlease check your pattern syntax and try again.`;
  }
}

function htmlEscapeUnescape(input: string): string {
  const trimmed = input.trim();

  const hasEntities = /&[a-z]+;|&#\d+;/i.test(trimmed);

  if (hasEntities) {
    const unescaped = trimmed
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'");
    return `Unescaped:\n${unescaped}`;
  } else {
    const escaped = trimmed
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
    return `Escaped:\n${escaped}`;
  }
}

function codeBeautifier(input: string): string {
  const trimmed = input.trim();

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return jsonFormatter(trimmed);
  }

  if (trimmed.includes('<!DOCTYPE') || trimmed.includes('<html') || trimmed.includes('<div')) {
    return htmlFormatter(trimmed);
  }

  if (trimmed.includes('{') && (trimmed.includes(':') || trimmed.includes(';')) && !trimmed.startsWith('function')) {
    return cssFormatter(trimmed);
  }

  if (trimmed.includes('function') || trimmed.includes('const') || trimmed.includes('let') || trimmed.includes('var')) {
    return javascriptFormatter(trimmed);
  }

  if (trimmed.startsWith('<?xml') || (trimmed.startsWith('<') && trimmed.includes('><'))) {
    return xmlFormatter(trimmed);
  }

  return 'Unable to detect code type.\n\nSupported formats:\n- JSON (objects/arrays)\n- HTML (markup)\n- CSS (stylesheets)\n- JavaScript (code)\n- XML (markup)\n\nPlease ensure your input is valid code.';
}

function redirectRuleGenerator(input: string): string {
  const lines = input.split('\n').map(line => line.trim()).filter(line => line.length > 0);

  const rules: string[] = [];

  for (const line of lines) {
    const match = line.match(/^(.+?)\s*->\s*(.+)$/);
    if (match) {
      const oldPath = match[1].trim();
      const newPath = match[2].trim();
      rules.push(`${oldPath} ${newPath} 301`);
    }
  }

  if (rules.length === 0) {
    return 'No redirect rules generated.\n\nPlease use this format (one per line):\n\n/old-path -> /new-path\n/another-old -> /another-new\n\nOutput format: Netlify _redirects';
  }

  return `# Netlify redirect rules\n\n${rules.join('\n')}`;
}

function httpHeaderChecker(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'Please enter HTTP headers to analyze.\n\nExample:\nContent-Type: text/html\nCache-Control: max-age=3600\nX-Frame-Options: DENY';
  }

  const lines = trimmed.split('\n');
  const result: string[] = ['HTTP Header Analysis:\n'];

  lines.forEach((line, index) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const header = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();
      result.push(`${index + 1}. ${header}: ${value}`);

      const lowerHeader = header.toLowerCase();
      if (lowerHeader === 'cache-control') {
        result.push(`   Type: Caching directive`);
      } else if (lowerHeader === 'content-type') {
        result.push(`   Type: Content specification`);
      } else if (lowerHeader.startsWith('x-')) {
        result.push(`   Type: Custom header`);
      } else if (['content-security-policy', 'x-frame-options', 'x-content-type-options'].includes(lowerHeader)) {
        result.push(`   Type: Security header`);
      }
    }
  });

  return result.join('\n');
}

function urlRedirectChecker(input: string): string {
  const trimmed = input.trim();

  if (!trimmed || !trimmed.startsWith('http')) {
    return 'Please enter a valid URL to check redirects.\n\nExample:\nhttps://example.com/old-page\n\nNote: This tool simulates redirect checking. In production, it would make actual HTTP requests.';
  }

  return `URL Redirect Analysis:\n\nOriginal URL: ${trimmed}\n\nStatus: This is a client-side tool simulation.\n\nTo check actual redirects, use browser developer tools or server-side tools.\n\nCommon redirect types:\n- 301: Permanent redirect\n- 302: Temporary redirect\n- 307: Temporary redirect (preserves method)\n- 308: Permanent redirect (preserves method)`;
}

function sslCertificateChecker(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'Please enter a domain to check SSL certificate.\n\nExample:\nexample.com\n\nNote: This tool provides information about SSL certificate checking. Actual certificate validation requires server-side processing.';
  }

  const domain = trimmed.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];

  return `SSL Certificate Information for: ${domain}\n\nNote: This is a client-side tool simulation.\n\nTo check actual SSL certificates:\n1. Click the padlock icon in your browser\n2. View certificate details\n3. Check expiration date\n4. Verify issuer\n5. Confirm domain match\n\nImportant SSL checks:\n- Valid certificate authority\n- Not expired\n- Domain name matches\n- Proper encryption strength`;
}

function websiteStatusChecker(input: string): string {
  const trimmed = input.trim();

  if (!trimmed || !trimmed.startsWith('http')) {
    return 'Please enter a website URL to check status.\n\nExample:\nhttps://example.com\n\nNote: This tool simulates status checking. Actual uptime monitoring requires server-side processing.';
  }

  return `Website Status Check:\n\nURL: ${trimmed}\n\nNote: This is a client-side tool simulation.\n\nFor actual website monitoring:\n1. Use browser developer tools (Network tab)\n2. Check HTTP response codes\n3. Monitor response times\n4. Use uptime monitoring services\n\nCommon status codes:\n- 200: OK (website is up)\n- 301/302: Redirect\n- 404: Not found\n- 500: Server error\n- 503: Service unavailable`;
}

function domainAgeChecker(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'Please enter a domain name to check age.\n\nExample:\nexample.com\n\nNote: This tool provides information about domain age checking. Actual WHOIS lookups require server-side processing or WHOIS API access.';
  }

  const domain = trimmed.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];

  return `Domain Age Information for: ${domain}\n\nNote: This is a client-side tool simulation.\n\nTo check actual domain age:\n1. Use WHOIS lookup services\n2. Check domain registrar\n3. View creation date\n4. Check expiration date\n5. View registration history\n\nDomain age factors for SEO:\n- Older domains may have more authority\n- Domain history matters\n- Consistent ownership is positive\n- Registration length shows commitment`;
}

function userAgentParser(input: string): string {
  const trimmed = input.trim();

  if (!trimmed) {
    return 'Please enter a User-Agent string to parse.\n\nExample:\nMozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';
  }

  const result: string[] = ['User-Agent Analysis:\n'];

  if (trimmed.includes('Chrome')) {
    result.push('Browser: Chrome');
    const chromeMatch = trimmed.match(/Chrome\/([\d.]+)/);
    if (chromeMatch) result.push(`Version: ${chromeMatch[1]}`);
  } else if (trimmed.includes('Firefox')) {
    result.push('Browser: Firefox');
    const ffMatch = trimmed.match(/Firefox\/([\d.]+)/);
    if (ffMatch) result.push(`Version: ${ffMatch[1]}`);
  } else if (trimmed.includes('Safari') && !trimmed.includes('Chrome')) {
    result.push('Browser: Safari');
    const safariMatch = trimmed.match(/Version\/([\d.]+)/);
    if (safariMatch) result.push(`Version: ${safariMatch[1]}`);
  } else if (trimmed.includes('Edge')) {
    result.push('Browser: Edge');
    const edgeMatch = trimmed.match(/Edge\/([\d.]+)/);
    if (edgeMatch) result.push(`Version: ${edgeMatch[1]}`);
  }

  if (trimmed.includes('Windows NT')) {
    result.push('Operating System: Windows');
    if (trimmed.includes('Windows NT 10.0')) result.push('Version: Windows 10/11');
    else if (trimmed.includes('Windows NT 6.3')) result.push('Version: Windows 8.1');
  } else if (trimmed.includes('Mac OS X')) {
    result.push('Operating System: macOS');
  } else if (trimmed.includes('Linux')) {
    result.push('Operating System: Linux');
  } else if (trimmed.includes('Android')) {
    result.push('Operating System: Android');
  } else if (trimmed.includes('iPhone') || trimmed.includes('iPad')) {
    result.push('Operating System: iOS');
  }

  if (trimmed.includes('Mobile')) {
    result.push('Device Type: Mobile');
  } else if (trimmed.includes('Tablet')) {
    result.push('Device Type: Tablet');
  } else {
    result.push('Device Type: Desktop');
  }

  return result.join('\n');
}

function hreflangTagGenerator(input: string): string {
  const lines = input.split('\n').map(line => line.trim()).filter(line => line.length > 0);

  if (lines.length === 0) {
    return 'Please enter URLs with language codes.\n\nFormat (one per line):\nen https://example.com/en/\nes https://example.com/es/\nfr https://example.com/fr/\n\nCommon language codes:\nen (English), es (Spanish), fr (French), de (German), it (Italian), pt (Portuguese)';
  }

  const tags: string[] = [];

  for (const line of lines) {
    const parts = line.split(/\s+/);
    if (parts.length >= 2) {
      const lang = parts[0];
      const url = parts[1];
      tags.push(`<link rel="alternate" hreflang="${lang}" href="${url}" />`);
    }
  }

  if (tags.length === 0) {
    return 'No valid hreflang tags generated.\n\nPlease use the format:\nlanguage-code URL';
  }

  return tags.join('\n');
}

function cacheControlHeaderGenerator(input: string): string {
  const trimmed = input.trim().toLowerCase();

  if (!trimmed) {
    return 'Cache-Control Header Generator\n\nEnter a cache type:\n- static (for images, CSS, JS)\n- dynamic (for HTML pages)\n- api (for API responses)\n- no-cache (prevent caching)\n\nOr enter custom directives like: max-age=3600, public';
  }

  let header = '';

  if (trimmed === 'static') {
    header = 'Cache-Control: public, max-age=31536000, immutable';
  } else if (trimmed === 'dynamic') {
    header = 'Cache-Control: public, max-age=3600, must-revalidate';
  } else if (trimmed === 'api') {
    header = 'Cache-Control: private, max-age=300, must-revalidate';
  } else if (trimmed === 'no-cache') {
    header = 'Cache-Control: no-cache, no-store, must-revalidate';
  } else {
    header = `Cache-Control: ${trimmed}`;
  }

  return `${header}\n\nCommon directives:\n- public: Can be cached by browsers and CDNs\n- private: Only browser can cache\n- max-age=X: Cache for X seconds\n- no-cache: Must revalidate before use\n- no-store: Do not cache at all\n- immutable: Content never changes\n- must-revalidate: Validate stale cache`;
}

function pngToJpgConverter(input: string): string {
  return 'Image conversion feature is not yet available in this lightweight browser-based version.\n\nThis tool requires file upload and canvas processing capabilities that will be added in a future update.\n\nFor now, you can use desktop software or online services that support binary image file conversion.';
}

function csvToJsonConverter(input: string): string {
  try {
    const lines = input.trim().split('\n');
    if (lines.length < 2) {
      return 'Invalid CSV input.\n\nPlease provide at least a header row and one data row.';
    }

    const headers = lines[0].split(',').map(h => h.trim());
    const result = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const obj: any = {};
      headers.forEach((header, index) => {
        obj[header] = values[index] || '';
      });
      result.push(obj);
    }

    return JSON.stringify(result, null, 2);
  } catch (error) {
    return 'Error converting CSV to JSON.\n\nPlease check your CSV format and try again.';
  }
}

function jsonToCsvConverter(input: string): string {
  try {
    const data = JSON.parse(input);

    if (!Array.isArray(data) || data.length === 0) {
      return 'Invalid JSON input.\n\nPlease provide a JSON array of objects.';
    }

    const headers = Object.keys(data[0]);
    const csvLines = [headers.join(',')];

    for (const row of data) {
      const values = headers.map(header => {
        const value = row[header] || '';
        return String(value).includes(',') ? `"${value}"` : value;
      });
      csvLines.push(values.join(','));
    }

    return csvLines.join('\n');
  } catch (error) {
    return 'Error converting JSON to CSV.\n\nPlease ensure your input is a valid JSON array of objects.';
  }
}

function xmlFormatter(input: string): string {
  try {
    let formatted = input.trim();
    formatted = formatted.replace(/>\s*</g, '>\n<');

    let indented = '';
    let indent = 0;
    const lines = formatted.split('\n');

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('</')) {
        indent = Math.max(0, indent - 2);
      }

      indented += ' '.repeat(indent) + trimmed + '\n';

      if (trimmed.startsWith('<') && !trimmed.startsWith('</') && !trimmed.endsWith('/>') && !trimmed.includes('</')) {
        indent += 2;
      }
    }

    return indented.trim();
  } catch (error) {
    return 'Error formatting XML.\n\nPlease check your XML syntax.';
  }
}

function xmlToJsonConverter(input: string): string {
  return 'Basic XML to JSON conversion:\n\nFull XML parsing requires a dedicated library. For simple XML structures, consider manually converting the data or using a specialized tool.\n\nThis lightweight browser version focuses on JSON, CSV, and text operations.';
}

function yamlToJsonConverter(input: string): string {
  try {
    const lines = input.trim().split('\n');
    const result: any = {};
    let currentKey = '';
    let currentIndent = 0;

    for (const line of lines) {
      if (line.trim().startsWith('#') || line.trim() === '') continue;

      const indent = line.search(/\S/);
      const trimmed = line.trim();

      if (trimmed.includes(':')) {
        const [key, ...valueParts] = trimmed.split(':');
        const value = valueParts.join(':').trim();
        const cleanKey = key.trim();

        if (value) {
          if (value.startsWith('"') && value.endsWith('"')) {
            result[cleanKey] = value.slice(1, -1);
          } else if (value.startsWith("'") && value.endsWith("'")) {
            result[cleanKey] = value.slice(1, -1);
          } else if (value === 'true') {
            result[cleanKey] = true;
          } else if (value === 'false') {
            result[cleanKey] = false;
          } else if (value === 'null') {
            result[cleanKey] = null;
          } else if (!isNaN(Number(value))) {
            result[cleanKey] = Number(value);
          } else {
            result[cleanKey] = value;
          }
        } else {
          result[cleanKey] = null;
        }
      }
    }

    return JSON.stringify(result, null, 2);
  } catch (error) {
    return 'Error converting YAML to JSON.\n\nPlease ensure your YAML is properly formatted.\n\nNote: This tool supports simple YAML structures with key-value pairs. Complex nested structures may not be fully supported.';
  }
}

function jsonToYamlConverter(input: string): string {
  try {
    const obj = JSON.parse(input);

    const formatValue = (value: any): string => {
      if (value === null) return 'null';
      if (typeof value === 'string') {
        if (value.includes(':') || value.includes('#') || value.includes('\n')) {
          return `"${value}"`;
        }
        return value;
      }
      return String(value);
    };

    const convertToYaml = (obj: any, indent: number = 0): string => {
      const spaces = '  '.repeat(indent);
      let yaml = '';

      if (Array.isArray(obj)) {
        for (const item of obj) {
          if (typeof item === 'object' && item !== null) {
            yaml += `${spaces}-\n${convertToYaml(item, indent + 1)}`;
          } else {
            yaml += `${spaces}- ${formatValue(item)}\n`;
          }
        }
      } else if (typeof obj === 'object' && obj !== null) {
        for (const [key, value] of Object.entries(obj)) {
          if (typeof value === 'object' && value !== null) {
            if (Array.isArray(value)) {
              yaml += `${spaces}${key}:\n`;
              yaml += convertToYaml(value, indent + 1);
            } else {
              yaml += `${spaces}${key}:\n`;
              yaml += convertToYaml(value, indent + 1);
            }
          } else {
            yaml += `${spaces}${key}: ${formatValue(value)}\n`;
          }
        }
      }

      return yaml;
    };

    return convertToYaml(obj).trim();
  } catch (error) {
    return 'Error converting JSON to YAML.\n\nPlease ensure your JSON is valid and properly formatted.';
  }
}

function timestampConverter(input: string): string {
  try {
    const trimmed = input.trim();

    if (/^\d+$/.test(trimmed)) {
      const timestamp = parseInt(trimmed);
      const date = new Date(timestamp < 10000000000 ? timestamp * 1000 : timestamp);

      if (isNaN(date.getTime())) {
        return 'Invalid timestamp.\n\nPlease provide a valid Unix timestamp (seconds or milliseconds).';
      }

      return `Timestamp: ${timestamp}\n\n` +
        `ISO 8601: ${date.toISOString()}\n` +
        `UTC: ${date.toUTCString()}\n` +
        `Local: ${date.toString()}\n` +
        `Date: ${date.toLocaleDateString()}\n` +
        `Time: ${date.toLocaleTimeString()}`;
    } else {
      const date = new Date(trimmed);

      if (isNaN(date.getTime())) {
        return 'Invalid date format.\n\nPlease provide a valid date string (e.g., "2024-01-15" or "January 15, 2024") or Unix timestamp.';
      }

      const timestampSeconds = Math.floor(date.getTime() / 1000);
      const timestampMillis = date.getTime();

      return `Date: ${trimmed}\n\n` +
        `Unix Timestamp (seconds): ${timestampSeconds}\n` +
        `Unix Timestamp (milliseconds): ${timestampMillis}\n` +
        `ISO 8601: ${date.toISOString()}\n` +
        `UTC: ${date.toUTCString()}`;
    }
  } catch (error) {
    return 'Error converting timestamp.\n\nPlease provide either:\n- Unix timestamp (e.g., 1705334400)\n- Date string (e.g., "2024-01-15" or "January 15, 2024")';
  }
}

function urlQueryParser(input: string): string {
  try {
    let urlString = input.trim();

    if (!urlString.includes('?')) {
      return 'No query parameters found.\n\nPlease provide a URL with query parameters (e.g., https://example.com?key=value).';
    }

    const queryString = urlString.split('?')[1].split('#')[0];
    const params = new URLSearchParams(queryString);

    const result: string[] = ['Query Parameters:\n'];
    params.forEach((value, key) => {
      result.push(`${key} = ${value}`);
    });

    return result.join('\n');
  } catch (error) {
    return 'Error parsing URL.\n\nPlease provide a valid URL with query parameters.';
  }
}

export const toolRegistry: Tool[] = [
  {
    slug: 'json-validator',
    name: 'JSON Validator',
    description: 'Validate JSON syntax and check structure',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: jsonValidator,
    exampleInput: '{"name":"John","age":30,"city":"New York"}'
  },
  {
    slug: 'csv-to-json-converter',
    name: 'CSV to JSON Converter',
    description: 'Convert CSV data to JSON format',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: csvToJsonConverter,
    exampleInput: 'name,age,city\nJohn,30,New York\nJane,25,Los Angeles'
  },
  {
    slug: 'json-to-csv-converter',
    name: 'JSON to CSV Converter',
    description: 'Convert JSON arrays to CSV format',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: jsonToCsvConverter,
    exampleInput: '[{"name":"John","age":30,"city":"New York"},{"name":"Jane","age":25,"city":"Los Angeles"}]'
  },
  {
    slug: 'xml-formatter',
    name: 'XML Formatter',
    description: 'Format XML with clean indentation',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: xmlFormatter,
    exampleInput: '<root><person><name>John</name><age>30</age></person></root>'
  },
  {
    slug: 'xml-to-json-converter',
    name: 'XML to JSON Converter',
    description: 'Convert XML to JSON format',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: xmlToJsonConverter,
    exampleInput: '<person><name>John</name><age>30</age></person>'
  },
  {
    slug: 'yaml-to-json-converter',
    name: 'YAML to JSON Converter',
    description: 'Convert YAML to JSON format',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: yamlToJsonConverter,
    exampleInput: 'name: John\nage: 30\ncity: New York'
  },
  {
    slug: 'json-to-yaml-converter',
    name: 'JSON to YAML Converter',
    description: 'Convert JSON data to YAML format',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: jsonToYamlConverter,
    exampleInput: '{"name":"John","age":30,"city":"New York"}'
  },
  {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    description: 'Convert Unix timestamps to readable dates and vice versa',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: timestampConverter,
    exampleInput: '1705334400'
  },
  {
    slug: 'url-query-parser',
    name: 'URL Query Parser',
    description: 'Extract and parse URL query parameters',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: urlQueryParser,
    exampleInput: 'https://example.com/search?q=test&page=1&sort=date'
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    description: 'Count characters with and without spaces, track Twitter limits',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'stats',
    run: characterCounter,
    exampleInput: 'Type or paste your text here to count characters, spaces, and check Twitter character limits in real-time.'
  },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, characters, paragraphs, sentences, and estimate reading time',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'stats',
    run: wordCounter,
    exampleInput: 'The quick brown fox jumps over the lazy dog. This sentence contains nine words.\n\nThis is a second paragraph with more content to count.'
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    description: 'Convert text to UPPERCASE, lowercase, Title Case, Sentence case, or aLtErNaTiNg CaSe',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: textCaseConverter,
    exampleInput: 'this text will be converted to multiple case formats for easy copying'
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Beautify and validate JSON with proper indentation',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: jsonFormatter,
    exampleInput: '{"name":"John","age":30,"city":"New York","hobbies":["reading","coding","gaming"]}'
  },
  {
    slug: 'json-minifier',
    name: 'JSON Minifier',
    description: 'Minify JSON by removing whitespace and formatting',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: jsonMinifier,
    exampleInput: '{\n  "name": "John",\n  "age": 30,\n  "city": "New York"\n}'
  },
  {
    slug: 'remove-line-breaks',
    name: 'Remove Line Breaks',
    description: 'Remove all line breaks and combine text into a single line',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: removeLineBreaks,
    exampleInput: 'This text\nhas multiple\nline breaks\nthat will be removed'
  },
  {
    slug: 'remove-markdown-formatting',
    name: 'Remove Markdown Formatting',
    description: 'Strip all Markdown syntax and formatting from your text',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: removeMarkdownFormatting,
    exampleInput: '# Hello World\n\nThis is **bold** and *italic* text.\n\n- Item 1\n- Item 2\n\n> Blockquote\n\n[Link](https://example.com)'
  },
  {
    slug: 'clean-ai-text',
    name: 'Clean AI Text',
    description: 'Remove AI formatting artifacts and normalize spacing',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cleanAiText,
    exampleInput: '# AI Generated Text\n\nThis text has **formatting** and *markdown* that needs to be cleaned.\n\n\n\nExtra spacing too.'
  },
  {
    slug: 'remove-ai-formatting',
    name: 'Remove AI Formatting',
    description: 'Strip AI-generated markdown and formatting artifacts',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cleanAiText,
    exampleInput: '**Bold text** from ChatGPT with *italic* and `code` formatting that needs cleaning'
  },
  {
    slug: 'chatgpt-to-plain-text',
    name: 'ChatGPT to Plain Text',
    description: 'Convert ChatGPT formatted output to clean plain text',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cleanAiText,
    exampleInput: '### ChatGPT Response\n\nHere is the **formatted** response with:\n\n1. Lists\n2. **Bold text**\n3. *Italic text*'
  },
  {
    slug: 'fix-ai-spacing',
    name: 'Fix AI Spacing',
    description: 'Fix spacing issues in AI-generated text',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cleanAiText,
    exampleInput: 'AI text with   extra   spaces\n\n\n\nand too many blank lines'
  },
  {
    slug: 'ai-paragraph-cleaner',
    name: 'AI Paragraph Cleaner',
    description: 'Clean and normalize paragraph structure in AI text',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiParagraphCleaner,
    exampleInput: 'AI paragraph with\nbroken lines and\nweird spacing.\n\n\n\nAnother paragraph\nwith issues.'
  },
  {
    slug: 'ai-bullet-point-fixer',
    name: 'AI Bullet Point Fixer',
    description: 'Fix bullet point formatting in AI-generated lists',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiBulletPointFixer,
    exampleInput: '* First bullet point\n* Second bullet point\n- Third bullet point\n1. Numbered item'
  },
  {
    slug: 'ai-essay-formatter',
    name: 'AI Essay Formatter',
    description: 'Format AI-generated essays and articles properly',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiEssayFormatter,
    exampleInput: '# Essay Title\n\nThis is the **introduction** with some formatting.\n\n## Body Paragraph\n\nMore *content* here.'
  },
  {
    slug: 'ai-markdown-remover',
    name: 'AI Markdown Remover',
    description: 'Remove markdown syntax from AI responses',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiMarkdownRemover,
    exampleInput: '## Heading\n\nThis has **bold** and *italic* and `code` formatting to remove.'
  },
  {
    slug: 'ai-text-humanizer',
    name: 'AI Text Humanizer',
    description: 'Make AI-generated text sound more natural and human',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiTextHumanizer,
    exampleInput: 'I would be happy to assist you with this matter. It is important to note that one must consider all available options.'
  },
  {
    slug: 'ai-line-break-fixer',
    name: 'AI Line Break Fixer',
    description: 'Fix line break issues in AI-generated text',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiLineBreakFixer,
    exampleInput: 'This sentence is\nbroken across lines.\nAnother sentence\nsplit awkwardly.'
  },
  {
    slug: 'ai-copy-cleaner',
    name: 'AI Copy Cleaner',
    description: 'Clean AI text for copywriting and marketing',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiCopyCleaner,
    exampleInput: '**Exclusive Offer**\n\nGet *50% off* our premium product.\n\n## Features\n\n- Feature one\n- Feature two'
  },
  {
    slug: 'ai-text-simplifier',
    name: 'AI Text Simplifier',
    description: 'Simplify complex AI-generated text',
    category: 'ai-text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: aiTextSimplifier,
    exampleInput: 'It is imperative to utilize this tool to facilitate the process and demonstrate comprehension of the multifaceted implications.'
  },
  {
    slug: 'serp-preview-tool',
    name: 'SERP Preview Tool',
    description: 'Preview how your page will appear in Google search results',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: serpPreviewTool,
    exampleInput: 'Title: Best SEO Tools for Web Developers | OneToolFix\nDescription: Discover free online tools for text formatting, SEO optimization, and web development. Fast, simple, and browser-based tools.\nURL: https://onetoolfix.com/tools'
  },
  {
    slug: 'slug-generator',
    name: 'URL Slug Generator',
    description: 'Generate SEO-friendly URL slugs from text',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: slugGenerator,
    exampleInput: 'How to Create the Perfect URL Slug for SEO'
  },
  {
    slug: 'meta-description-generator',
    name: 'Meta Description Generator',
    description: 'Generate optimized meta description tags',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: metaDescriptionGenerator,
    exampleInput: 'Free online tools for text formatting, SEO optimization, and web development. Fast, simple, and browser-based utilities.'
  },
  {
    slug: 'title-tag-generator',
    name: 'Title Tag Generator',
    description: 'Generate optimized HTML title tags',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: titleTagGenerator,
    exampleInput: 'Best SEO Tools for Web Developers | OneToolFix'
  },
  {
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    description: 'Remove double spaces and extra whitespace from text',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: removeExtraSpaces,
    exampleInput: 'This  text   has    too     many      spaces'
  },
  {
    slug: 'clean-copied-text',
    name: 'Clean Copied Text',
    description: 'Clean text copied from PDFs, websites, or documents',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cleanCopiedText,
    exampleInput: 'Text  with   weird    spacing\n\n\nand strange characters'
  },
  {
    slug: 'paragraph-reformatter',
    name: 'Paragraph Reformatter',
    description: 'Reformat paragraphs with proper spacing and indentation',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: paragraphReformatter,
    exampleInput: 'First paragraph with\nbroken lines that need\nto be combined.\n\nSecond paragraph also\nhas line breaks.'
  },
  {
    slug: 'sentence-capitalizer',
    name: 'Sentence Capitalizer',
    description: 'Capitalize the first letter of every sentence',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: sentenceCapitalizer,
    exampleInput: 'this is the first sentence. this is the second sentence. and this is the third one.'
  },
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder Decoder',
    description: 'Encode or decode Base64 strings',
    category: 'data-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: base64EncoderDecoder,
    exampleInput: 'Hello World - this will be encoded to Base64'
  },
  {
    slug: 'markdown-to-html',
    name: 'Markdown to HTML',
    description: 'Convert Markdown formatting to HTML tags',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: markdownToHtml,
    exampleInput: '# Heading 1\n\n## Heading 2\n\nThis is **bold** and this is *italic*.\n\n[Link](https://example.com)'
  },
  {
    slug: 'text-compare',
    name: 'Text Compare Tool',
    description: 'Compare two texts and highlight differences',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: textCompare,
    exampleInput: 'First version of text\nWith multiple lines\n---COMPARE---\nSecond version of text\nWith different lines'
  },
  {
    slug: 'smart-quote-converter',
    name: 'Smart Quote Converter',
    description: 'Convert curly quotes to straight quotes',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: smartQuoteConverter,
    exampleInput: '"Hello World" and \'single quotes\' need converting'
  },
  {
    slug: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    description: 'Remove duplicate lines from your text',
    category: 'text-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: duplicateLineRemover,
    exampleInput: 'apple\nbanana\napple\norange\nbanana\ngrape'
  },
  {
    slug: 'title-tag-length-checker',
    name: 'Title Tag Length Checker',
    description: 'Check if your title tag length is optimized for search engines',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'stats',
    run: titleTagLengthChecker,
    exampleInput: 'Best SEO Tools for Web Developers | OneToolFix'
  },
  {
    slug: 'meta-description-length-checker',
    name: 'Meta Description Length Checker',
    description: 'Verify your meta description is within recommended character limits',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'stats',
    run: metaDescriptionLengthChecker,
    exampleInput: 'Discover free online tools for text formatting, SEO optimization, and web development. Fast, simple, and browser-based tools to boost your productivity.'
  },
  {
    slug: 'open-graph-tag-preview',
    name: 'Open Graph Tag Preview',
    description: 'Preview and validate Open Graph meta tags for social sharing',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: openGraphTagPreview,
    exampleInput: '<meta property="og:title" content="OneToolFix - Free Online Tools">\n<meta property="og:description" content="Fast browser-based tools">\n<meta property="og:image" content="https://example.com/image.jpg">'
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    description: 'Minify HTML code by removing excess whitespace and comments',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: htmlMinifier,
    exampleInput: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Example</title>\n  </head>\n  <body>\n    <h1>Hello World</h1>\n    <!-- This is a comment -->\n  </body>\n</html>'
  },
  {
    slug: 'robots-txt-generator',
    name: 'Robots.txt Generator',
    description: 'Generate a robots.txt file for your website',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: robotsTxtGenerator,
    exampleInput: 'https://example.com'
  },
  {
    slug: 'sitemap-xml-generator',
    name: 'Sitemap XML Generator',
    description: 'Generate XML sitemap from a list of URLs',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: sitemapXmlHelper,
    exampleInput: 'https://example.com/\nhttps://example.com/about\nhttps://example.com/contact\nhttps://example.com/blog'
  },
  {
    slug: 'canonical-tag-checker',
    name: 'Canonical Tag Checker',
    description: 'Detect and verify canonical URL tags in HTML',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: canonicalTagChecker,
    exampleInput: '<html>\n<head>\n  <link rel="canonical" href="https://example.com/page" />\n  <title>Example Page</title>\n</head>\n</html>'
  },
  {
    slug: 'redirect-rule-generator',
    name: 'Redirect Rule Generator',
    description: 'Generate redirect rules for Netlify redirects',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: redirectRuleGenerator,
    exampleInput: '/old-page -> /new-page\n/blog/old-post -> /blog/new-post\n/about-us -> /about'
  },
  {
    slug: 'meta-tag-extractor',
    name: 'HTML Meta Tag Extractor',
    description: 'Extract all meta tags from HTML pages',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: htmlMetaTagExtractor,
    exampleInput: '<html>\n<head>\n  <title>Example Page</title>\n  <meta name="description" content="Example description">\n  <link rel="canonical" href="https://example.com">\n  <meta property="og:title" content="Example OG Title">\n</head>\n</html>'
  },
  {
    slug: 'html-link-extractor',
    name: 'HTML Link Extractor',
    description: 'Extract all internal and external links from HTML',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: htmlLinkExtractor,
    exampleInput: '<a href="/about">About Us</a>\n<a href="https://example.com">External Link</a>\n<a href="/contact">Contact</a>'
  },
  {
    slug: 'http-header-checker',
    name: 'HTTP Header Checker',
    description: 'Analyze and validate HTTP response headers',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: httpHeaderChecker,
    exampleInput: 'Content-Type: text/html; charset=UTF-8\nCache-Control: max-age=3600, public\nX-Frame-Options: SAMEORIGIN\nX-Content-Type-Options: nosniff'
  },
  {
    slug: 'url-redirect-checker',
    name: 'URL Redirect Checker',
    description: 'Check URL redirects and redirect chains',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: urlRedirectChecker,
    exampleInput: 'https://example.com/old-page'
  },
  {
    slug: 'ssl-certificate-checker',
    name: 'SSL Certificate Checker',
    description: 'Check SSL certificate status and validity',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: sslCertificateChecker,
    exampleInput: 'example.com'
  },
  {
    slug: 'website-status-checker',
    name: 'Website Status Checker',
    description: 'Check website uptime and HTTP status codes',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: websiteStatusChecker,
    exampleInput: 'https://example.com'
  },
  {
    slug: 'domain-age-checker',
    name: 'Domain Age Checker',
    description: 'Check domain age and registration information',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: domainAgeChecker,
    exampleInput: 'example.com'
  },
  {
    slug: 'user-agent-parser',
    name: 'User Agent Parser',
    description: 'Parse and analyze User-Agent strings',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: userAgentParser,
    exampleInput: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  },
  {
    slug: 'hreflang-tag-generator',
    name: 'Hreflang Tag Generator',
    description: 'Generate hreflang tags for multilingual websites',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: hreflangTagGenerator,
    exampleInput: 'en https://example.com/en/\nes https://example.com/es/\nfr https://example.com/fr/'
  },
  {
    slug: 'cache-control-header-generator',
    name: 'Cache Control Header Generator',
    description: 'Generate Cache-Control HTTP headers for caching strategies',
    category: 'web-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cacheControlHeaderGenerator,
    exampleInput: 'static'
  },
  {
    slug: 'meta-tag-generator',
    name: 'Meta Tag Generator',
    description: 'Generate SEO-optimized meta tags for web pages',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: metaTagGenerator,
    exampleInput: 'Title: OneToolFix - Free Online Tools\nDescription: Fast browser-based tools for text, SEO, and web development\nCanonical: https://onetoolfix.com/\nOG Title: OneToolFix\nOG Description: Collection of free online productivity tools'
  },
  {
    slug: 'robots-meta-tag-generator',
    name: 'Robots Meta Tag Generator',
    description: 'Generate robots meta tags for controlling search engine crawling',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: robotsMetaTagGenerator,
    exampleInput: 'noindex, nofollow'
  },
  {
    slug: 'canonical-tag-generator',
    name: 'Canonical Tag Generator',
    description: 'Generate canonical link tags to prevent duplicate content',
    category: 'seo-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: canonicalTagGenerator,
    exampleInput: 'https://example.com/page'
  },
  {
    slug: 'css-minifier',
    name: 'CSS Minifier',
    description: 'Minify CSS code by removing whitespace and comments',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cssMinifier,
    exampleInput: '/* Main styles */\nbody {\n  margin: 0;\n  padding: 0;\n  font-family: Arial, sans-serif;\n}\n\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n}'
  },
  {
    slug: 'javascript-formatter',
    name: 'JavaScript Formatter',
    description: 'Format JavaScript code with basic indentation and spacing',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: javascriptFormatter,
    exampleInput: 'function greet(name){return "Hello, "+name+"!";} const message=greet("World");console.log(message);'
  },
  {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    description: 'Format HTML code with proper indentation and structure',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: htmlFormatter,
    exampleInput: '<!DOCTYPE html><html><head><title>Example</title></head><body><div class="container"><h1>Hello World</h1><p>Welcome to our site</p></div></body></html>'
  },
  {
    slug: 'css-formatter',
    name: 'CSS Formatter',
    description: 'Format CSS code with proper indentation and spacing',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: cssFormatter,
    exampleInput: 'body{margin:0;padding:0;font-family:Arial,sans-serif;}.container{max-width:1200px;margin:0 auto;padding:20px;}'
  },
  {
    slug: 'js-minifier',
    name: 'JS Minifier',
    description: 'Minify JavaScript code by removing whitespace and comments',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: jsMinifier,
    exampleInput: '// This is a comment\nfunction greet(name) {\n  return "Hello, " + name + "!";\n}\n\nconst message = greet("World");\nconsole.log(message);'
  },
  {
    slug: 'html-to-markdown',
    name: 'HTML to Markdown',
    description: 'Convert HTML markup to Markdown syntax',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: htmlToMarkdown,
    exampleInput: '<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<p>This is <strong>bold</strong> and this is <em>italic</em>.</p>\n<p><a href="https://example.com">Link</a></p>'
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder/Decoder',
    description: 'Encode or decode URL strings',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: urlEncoderDecoder,
    exampleInput: 'Hello World & Special Characters!'
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    description: 'Test regular expressions against text',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: regexTester,
    exampleInput: '/\\b[A-Z][a-z]+\\b/g\n---REGEX---\nThe Quick Brown Fox Jumps Over The Lazy Dog'
  },
  {
    slug: 'html-escape-unescape',
    name: 'HTML Escape/Unescape',
    description: 'Escape or unescape HTML special characters',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: htmlEscapeUnescape,
    exampleInput: '<div class="example">Hello & Welcome</div>'
  },
  {
    slug: 'code-beautifier',
    name: 'Code Beautifier',
    description: 'Automatically detect and beautify multiple code types',
    category: 'code-tools',
    inputType: 'textarea',
    outputType: 'textarea',
    run: codeBeautifier,
    exampleInput: '{"name":"John","age":30,"city":"New York","hobbies":["reading","coding","gaming"]}'
  }
];

export function getToolBySlug(slug: string): Tool | undefined {
  return toolRegistry.find(tool => tool.slug === slug);
}

export function getToolsByCategory(category: string): Tool[] {
  return toolRegistry.filter(tool => tool.category === category);
}
