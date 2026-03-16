'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Copy, Download, Sparkles, FileText, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface CleaningOptions {
  removeMarkdown: boolean;
  removeBold: boolean;
  removeEmojis: boolean;
  removeHashtags: boolean;
  removeEmDashes: boolean;
  removeSourceLabels: boolean;
  removeSources: boolean;
  removeBulletIcons: boolean;
  fixSpacing: boolean;
  fixLineBreaks: boolean;
  normalizePunctuation: boolean;
  convertToPlainText: boolean;
  keepParagraphStructure: boolean;
}

interface DetectedArtifact {
  id: string;
  type: 'source' | 'hashtag' | 'emoji' | 'label' | 'bullet' | 'promo' | 'sectionHeading';
  value: string;
  context?: string;
  isRemoved: boolean;
}

const DEFAULT_OPTIONS: CleaningOptions = {
  removeMarkdown: true,
  removeBold: false,
  removeEmojis: true,
  removeHashtags: true,
  removeSourceLabels: true,
  removeSources: true,
  removeEmDashes: true,
  removeBulletIcons: true,
  fixSpacing: true,
  fixLineBreaks: true,
  normalizePunctuation: true,
  convertToPlainText: false,
  keepParagraphStructure: true,
};

const EXAMPLE_TEXT = `## 🇸🇦 Saudi Arabia Visa Suspension – What You Need to Know

**Breaking Update:** Saudi Arabia has suspended visa services for several countries effective January 2026, according to Fragomen.

### What Happened?
✅ **Affected Countries:** Pakistan, Bangladesh, Ethiopia
📋 **Duration:** Temporary suspension pending policy review
⚠️ **Impact:** Tourist, work, and Umrah visas affected

> Source: Ministry of Foreign Affairs

### Who Is Affected?
👉 Current visa holders can complete their stay
🚫 New applications will not be processed until further notice

**Important:** Check with your local embassy for updates. (Reported by Reuters)

### What Should You Do Right Now?
Monitor official channels closely for the latest updates. Here is the full breakdown!

#SaudiArabia #VisaNews2026 #TravelUpdate #Immigration #BreakingNews

---
SEO Heading: Saudi Visa Suspension News
Facebook Summary (49 words):
Saudi Arabia suspends visa services for Pakistan, Bangladesh, and Ethiopia starting January 2026. Tourist, work, and Umrah visas affected. Current visa holders can complete stays. New applications on hold pending review. Check embassy for updates.

Tweet:
🇸🇦 Saudi Arabia suspends visas for Pakistan, Bangladesh & Ethiopia (Jan 2026). Tourist, work & Umrah visas affected. Current holders OK. New apps on hold. #VisaUpdate`;

const KNOWN_SOURCES = [
  'Fragomen', 'Reuters', 'Bloomberg', 'Associated Press', 'AP News',
  'Ministry of Foreign Affairs', 'CNN', 'BBC', 'The Guardian', 'New York Times',
  'Washington Post', 'Wall Street Journal', 'Financial Times', 'Forbes'
];

const PROMO_PATTERNS = [
  'Here is the full breakdown',
  'Read on',
  'This is a rapidly evolving situation',
  'Monitor official channels closely',
  'What you must know now',
  'Stay tuned for updates',
  'Keep reading for more details',
  'Check back for updates',
];

const SECTION_HEADING_PATTERNS = [
  /^What Happened\??$/i,
  /^Who Is Affected\??$/i,
  /^Context: Why Now\??$/i,
  /^What Should You Do( Right)? Now\??$/i,
  /^Key (Points|Takeaways|Details):?$/i,
  /^What (This|It) Means:?$/i,
  /^Why (This|It) Matters:?$/i,
  /^The Bottom Line:?$/i,
  /^Quick Summary:?$/i,
];

export default function AITextCleanerHero() {
  const [inputHtml, setInputHtml] = useState('');
  const [inputPlainText, setInputPlainText] = useState('');
  const [output, setOutput] = useState('');
  const [plainOutput, setPlainOutput] = useState('');
  const [options, setOptions] = useState<CleaningOptions>(DEFAULT_OPTIONS);
  const [copied, setCopied] = useState(false);
  const [detectedArtifacts, setDetectedArtifacts] = useState<DetectedArtifact[]>([]);
  const inputEditorRef = useRef<HTMLDivElement>(null);

  // Generate unique ID
  const generateId = () => `artifact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Convert text to Unicode bold characters
  const toBoldUnicode = (text: string): string => {
    const boldMap: { [key: string]: string } = {
      'A': '𝗔', 'B': '𝗕', 'C': '𝗖', 'D': '𝗗', 'E': '𝗘', 'F': '𝗙', 'G': '𝗚', 'H': '𝗛', 'I': '𝗜', 'J': '𝗝',
      'K': '𝗞', 'L': '𝗟', 'M': '𝗠', 'N': '𝗡', 'O': '𝗢', 'P': '𝗣', 'Q': '𝗤', 'R': '𝗥', 'S': '𝗦', 'T': '𝗧',
      'U': '𝗨', 'V': '𝗩', 'W': '𝗪', 'X': '𝗫', 'Y': '𝗬', 'Z': '𝗭',
      'a': '𝗮', 'b': '𝗯', 'c': '𝗰', 'd': '𝗱', 'e': '𝗲', 'f': '𝗳', 'g': '𝗴', 'h': '𝗵', 'i': '𝗶', 'j': '𝗷',
      'k': '𝗸', 'l': '𝗹', 'm': '𝗺', 'n': '𝗻', 'o': '𝗼', 'p': '𝗽', 'q': '𝗾', 'r': '𝗿', 's': '𝘀', 't': '𝘁',
      'u': '𝘂', 'v': '𝘃', 'w': '𝘄', 'x': '𝘅', 'y': '𝘆', 'z': '𝘇',
      '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵'
    };

    return text.split('').map(char => boldMap[char] || char).join('');
  };

  // Convert Unicode bold back to regular text
  const fromBoldUnicode = (text: string): string => {
    const regularMap: { [key: string]: string } = {
      '𝗔': 'A', '𝗕': 'B', '𝗖': 'C', '𝗗': 'D', '𝗘': 'E', '𝗙': 'F', '𝗚': 'G', '𝗛': 'H', '𝗜': 'I', '𝗝': 'J',
      '𝗞': 'K', '𝗟': 'L', '𝗠': 'M', '𝗡': 'N', '𝗢': 'O', '𝗣': 'P', '𝗤': 'Q', '𝗥': 'R', '𝗦': 'S', '𝗧': 'T',
      '𝗨': 'U', '𝗩': 'V', '𝗪': 'W', '𝗫': 'X', '𝗬': 'Y', '𝗭': 'Z',
      '𝗮': 'a', '𝗯': 'b', '𝗰': 'c', '𝗱': 'd', '𝗲': 'e', '𝗳': 'f', '𝗴': 'g', '𝗵': 'h', '𝗶': 'i', '𝗷': 'j',
      '𝗸': 'k', '𝗹': 'l', '𝗺': 'm', '𝗻': 'n', '𝗼': 'o', '𝗽': 'p', '𝗾': 'q', '𝗿': 'r', '𝘀': 's', '𝘁': 't',
      '𝘂': 'u', '𝘃': 'v', '𝘄': 'w', '𝘅': 'x', '𝘆': 'y', '𝘇': 'z',
      '𝟬': '0', '𝟭': '1', '𝟮': '2', '𝟯': '3', '𝟰': '4', '𝟱': '5', '𝟲': '6', '𝟳': '7', '𝟴': '8', '𝟵': '9'
    };

    return text.split('').map(char => regularMap[char] || char).join('');
  };

  // Sanitize HTML to allow only safe tags and convert bold to Unicode
  const sanitizeHtml = (html: string): string => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;

    const unsafeTags = ['script', 'style', 'iframe', 'object', 'embed'];
    unsafeTags.forEach(tag => {
      const elements = tempDiv.getElementsByTagName(tag);
      while (elements.length > 0) {
        elements[0].parentNode?.removeChild(elements[0]);
      }
    });

    // Convert <strong> and <b> tags to Unicode bold
    const strongElements = tempDiv.getElementsByTagName('strong');
    while (strongElements.length > 0) {
      const strongElement = strongElements[0];
      const boldText = toBoldUnicode(strongElement.textContent || '');
      const textNode = document.createTextNode(boldText);
      strongElement.parentNode?.replaceChild(textNode, strongElement);
    }

    const bElements = tempDiv.getElementsByTagName('b');
    while (bElements.length > 0) {
      const bElement = bElements[0];
      const boldText = toBoldUnicode(bElement.textContent || '');
      const textNode = document.createTextNode(boldText);
      bElement.parentNode?.replaceChild(textNode, bElement);
    }

    // Process all elements to preserve bold styling from inline styles
    const allElements = Array.from(tempDiv.getElementsByTagName('*'));
    for (let i = allElements.length - 1; i >= 0; i--) {
      const element = allElements[i] as HTMLElement;
      const allowedTags = ['p', 'br', 'span', 'div'];

      // Check if element has bold styling before we strip it
      const hasBoldStyle = element.style.fontWeight === 'bold' ||
                          element.style.fontWeight === '700' ||
                          parseInt(element.style.fontWeight) >= 700;

      if (!allowedTags.includes(element.tagName.toLowerCase())) {
        // If the element being removed had bold styling, convert to Unicode bold
        if (hasBoldStyle && element.textContent) {
          const boldText = toBoldUnicode(element.textContent);
          const textNode = document.createTextNode(boldText);
          element.parentNode?.replaceChild(textNode, element);
        } else {
          const textNode = document.createTextNode(element.textContent || '');
          element.parentNode?.replaceChild(textNode, element);
        }
      } else {
        // For allowed tags, check if they have bold styling via inline styles
        if (hasBoldStyle && element.textContent) {
          element.textContent = toBoldUnicode(element.textContent);
        }

        // Remove all attributes except data-artifact-* on spans
        const attrs = Array.from(element.attributes);
        attrs.forEach(attr => {
          if (!(element.tagName.toLowerCase() === 'span' && attr.name.startsWith('data-artifact-'))) {
            element.removeAttribute(attr.name);
          }
        });
      }
    }

    return tempDiv.innerHTML;
  };

  // Detect all artifacts in the text
  const detectArtifacts = (html: string, plainText: string): DetectedArtifact[] => {
    const artifacts: DetectedArtifact[] = [];
    const lines = plainText.split('\n');

    // Detect sources
    const sourcePatterns = [
      { pattern: /\(([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+){0,3})\)/g, prefix: '(', suffix: ')' },
      { pattern: /(?:Source|Via|According to|Reported by|Confirmed by):\s*([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+){0,3})/gi, full: true },
      { pattern: /\b(according to|reported by|confirmed by|via)\s+([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+){0,3})/gi, inline: true },
    ];

    sourcePatterns.forEach(({ pattern, prefix, suffix, full, inline }) => {
      let match;
      const regex = new RegExp(pattern);
      while ((match = regex.exec(plainText)) !== null) {
        const sourceName = inline ? match[2] : match[1];
        if (KNOWN_SOURCES.some(s => s.toLowerCase() === sourceName.toLowerCase())) {
          const context = full ? match[0] : inline ? match[0] : `${prefix || ''}${sourceName}${suffix || ''}`;
          artifacts.push({
            id: generateId(),
            type: 'source',
            value: sourceName,
            context,
            isRemoved: false,
          });
        }
      }
    });

    // Detect hashtags
    const hashtagPattern = /#[A-Za-z0-9_]+/g;
    let hashtagMatch;
    while ((hashtagMatch = hashtagPattern.exec(plainText)) !== null) {
      artifacts.push({
        id: generateId(),
        type: 'hashtag',
        value: hashtagMatch[0],
        isRemoved: false,
      });
    }

    // Detect emojis
    const emojiPattern = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}]/gu;
    let emojiMatch;
    while ((emojiMatch = emojiPattern.exec(plainText)) !== null) {
      artifacts.push({
        id: generateId(),
        type: 'emoji',
        value: emojiMatch[0],
        isRemoved: false,
      });
    }

    // Detect labels
    const labelPatterns = [
      /^(SEO Heading|Source|Summary|Facebook Summary|Instagram Caption|Tweet|LinkedIn Post)(\s*\(\d+\s*words?\))?:/gmi,
    ];

    labelPatterns.forEach(pattern => {
      let match;
      const regex = new RegExp(pattern);
      while ((match = regex.exec(plainText)) !== null) {
        artifacts.push({
          id: generateId(),
          type: 'label',
          value: match[0],
          isRemoved: false,
        });
      }
    });

    // Detect decorative bullets/icons
    const bulletPattern = /[✅📋👉🚫📢💼⚠️▪️▫️•◦∙⭐★☆➤➔→✓✔︎✗✘]/g;
    let bulletMatch;
    while ((bulletMatch = bulletPattern.exec(plainText)) !== null) {
      artifacts.push({
        id: generateId(),
        type: 'bullet',
        value: bulletMatch[0],
        isRemoved: false,
      });
    }

    // Detect promo/CTA lines
    lines.forEach(line => {
      PROMO_PATTERNS.forEach(promoPattern => {
        if (line.toLowerCase().includes(promoPattern.toLowerCase())) {
          artifacts.push({
            id: generateId(),
            type: 'promo',
            value: line.trim(),
            isRemoved: false,
          });
        }
      });
    });

    // Detect section headings
    lines.forEach(line => {
      const trimmed = line.trim();
      SECTION_HEADING_PATTERNS.forEach(pattern => {
        if (pattern.test(trimmed)) {
          artifacts.push({
            id: generateId(),
            type: 'sectionHeading',
            value: trimmed,
            isRemoved: false,
          });
        }
      });
    });

    // Remove duplicates based on value and type
    const uniqueArtifacts = artifacts.filter((artifact, index, self) =>
      index === self.findIndex(a => a.type === artifact.type && a.value === artifact.value)
    );

    return uniqueArtifacts;
  };

  // Wrap artifacts in HTML
  const wrapArtifactsInHtml = (html: string, artifacts: DetectedArtifact[]): string => {
    let result = html;

    artifacts.forEach(artifact => {
      if (artifact.type === 'source' && artifact.context) {
        const escapedContext = artifact.context.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escapedContext, 'g');
        result = result.replace(regex, `<span data-artifact-id="${artifact.id}" data-artifact-type="${artifact.type}">${artifact.context}</span>`);
      }
    });

    return result;
  };

  // Handle paste event
  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();

    const clipboardData = e.clipboardData;
    let html = clipboardData.getData('text/html');
    const plainText = clipboardData.getData('text/plain');

    console.log('Clipboard HTML:', html);
    console.log('Clipboard Plain Text:', plainText);

    if (!html) {
      html = plainText.replace(/\n/g, '<br>');
    }

    html = sanitizeHtml(html);
    console.log('Sanitized HTML:', html);

    const artifacts = detectArtifacts(html, plainText);
    setDetectedArtifacts(artifacts);

    html = wrapArtifactsInHtml(html, artifacts);
    console.log('Final HTML to render:', html);

    if (inputEditorRef.current) {
      // Convert HTML to text but preserve line breaks
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      const textWithBreaks = tempDiv.innerHTML; // Keep <br> tags

      inputEditorRef.current.innerHTML = textWithBreaks;
      setInputHtml(textWithBreaks);
      setInputPlainText(tempDiv.innerText);
    }
  };

  // Handle input changes
  const handleInput = () => {
    if (inputEditorRef.current) {
      const html = inputEditorRef.current.innerHTML;
      const plainText = inputEditorRef.current.innerText;
      setInputHtml(html);
      setInputPlainText(plainText);

      const artifacts = detectArtifacts(html, plainText);
      setDetectedArtifacts(prev => {
        const existingRemoved = prev.filter(a => a.isRemoved).map(a => ({ type: a.type, value: a.value }));
        return artifacts.map(artifact => {
          const wasRemoved = existingRemoved.find(e => e.type === artifact.type && e.value === artifact.value);
          return { ...artifact, isRemoved: wasRemoved ? true : false };
        });
      });
    }
  };

  // Extract text content from HTML
  const extractTextFromHtml = (html: string): string => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || '';
  };

  // Remove artifacts from text
  const removeArtifactsFromText = (text: string, artifacts: DetectedArtifact[]): string => {
    let result = text;

    artifacts.filter(a => a.isRemoved).forEach(artifact => {
      switch (artifact.type) {
        case 'source':
          if (artifact.context) {
            const escapedContext = artifact.context.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            result = result.replace(new RegExp(escapedContext, 'g'), '');
          }
          break;
        case 'hashtag':
          const escapedHashtag = artifact.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          result = result.replace(new RegExp(escapedHashtag, 'g'), '');
          break;
        case 'emoji':
        case 'bullet':
          const escapedChar = artifact.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          result = result.replace(new RegExp(escapedChar, 'g'), '');
          break;
        case 'label':
          const escapedLabel = artifact.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          result = result.replace(new RegExp(escapedLabel, 'gm'), '');
          break;
        case 'promo':
        case 'sectionHeading':
          const escapedLine = artifact.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          result = result.replace(new RegExp(`^.*${escapedLine}.*$`, 'gm'), '');
          break;
      }
    });

    // Cleanup
    result = result.replace(/\(\s*\)/g, '');
    result = result.replace(/\s+by\s+\./g, '.');
    result = result.replace(/\s+to\s+\./g, '.');

    return result;
  };

  // Clean the text based on options
  const cleanText = (html: string, plainText: string, opts: CleaningOptions, artifacts: DetectedArtifact[]): { formatted: string; plain: string } => {
    let resultHtml = html;
    let resultPlain = plainText;

    // Extract bold text from HTML first (only if NOT removing bold)
    const boldTexts: Set<string> = new Set();
    if (!opts.removeBold && !opts.convertToPlainText) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      const strongElements = tempDiv.getElementsByTagName('strong');
      const bElements = tempDiv.getElementsByTagName('b');

      Array.from(strongElements).forEach((el) => {
        const content = el.textContent?.trim() || '';
        if (content) boldTexts.add(content);
      });

      Array.from(bElements).forEach((el) => {
        const content = el.textContent?.trim() || '';
        if (content) boldTexts.add(content);
      });
    }

    // Remove artifacts based on toggles
    const artifactsToRemove = artifacts.map(a => {
      let shouldRemove = a.isRemoved;

      if (opts.removeSources && a.type === 'source') shouldRemove = true;
      if (opts.removeHashtags && a.type === 'hashtag') shouldRemove = true;
      if (opts.removeEmojis && a.type === 'emoji') shouldRemove = true;
      if (opts.removeSourceLabels && a.type === 'label') shouldRemove = true;
      if (opts.removeBulletIcons && a.type === 'bullet') shouldRemove = true;

      return { ...a, isRemoved: shouldRemove };
    });

    resultPlain = removeArtifactsFromText(resultPlain, artifactsToRemove);

    // Remove source labels
    if (opts.removeSourceLabels) {
      resultPlain = resultPlain.replace(/^(SEO Heading|Source|Summary|Facebook Summary|Instagram Caption|Tweet|LinkedIn Post)(\s*\(\d+\s*words?\))?:\s*/gmi, '');
      resultPlain = resultPlain.replace(/^(---\s*)?Facebook Summary.*?:\s*/gmi, '');
      resultPlain = resultPlain.replace(/^(---\s*)?Tweet:\s*/gmi, '');
    }

    // Store bold patterns before removing markdown (only if NOT removing bold)
    const boldPatterns: Array<{ placeholder: string; content: string }> = [];
    if (!opts.removeBold && !opts.convertToPlainText) {
      let counter = 0;

      // Extract bold from markdown syntax
      resultPlain = resultPlain.replace(/\*\*(.+?)\*\*/g, (match, content) => {
        const placeholder = `__BOLD_${counter}__`;
        boldPatterns.push({ placeholder, content: content.trim() });
        counter++;
        return placeholder;
      });
      resultPlain = resultPlain.replace(/__(.+?)__/g, (match, content) => {
        const placeholder = `__BOLD_${counter}__`;
        boldPatterns.push({ placeholder, content: content.trim() });
        counter++;
        return placeholder;
      });

      // Also preserve bold text that was in HTML
      boldTexts.forEach(boldText => {
        if (resultPlain.includes(boldText) && !boldPatterns.some(bp => bp.content === boldText)) {
          const escapedText = boldText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const regex = new RegExp(`\\b${escapedText}\\b`, 'g');
          const matches = resultPlain.match(regex);
          if (matches) {
            matches.forEach(() => {
              const placeholder = `__BOLD_${counter}__`;
              boldPatterns.push({ placeholder, content: boldText });
              resultPlain = resultPlain.replace(boldText, placeholder);
              counter++;
            });
          }
        }
      });
    }

    // Remove markdown
    if (opts.removeMarkdown) {
      resultPlain = resultPlain.replace(/^#{1,6}\s+/gm, '');
      resultPlain = resultPlain.replace(/^>\s+/gm, '');
      resultPlain = resultPlain.replace(/^---+\s*$/gm, '');
      resultPlain = resultPlain.replace(/^\*\*\*+\s*$/gm, '');
      resultPlain = resultPlain.replace(/```[\s\S]*?```/g, '');
      resultPlain = resultPlain.replace(/`([^`]+)`/g, '$1');
      resultPlain = resultPlain.replace(/^[\*\-\+]\s+/gm, '');
      resultPlain = resultPlain.replace(/^\d+\.\s+/gm, '');

      if (opts.removeBold || opts.convertToPlainText) {
        resultPlain = resultPlain.replace(/\*\*(.+?)\*\*/g, '$1');
        resultPlain = resultPlain.replace(/__(.+?)__/g, '$1');
      }
      resultPlain = resultPlain.replace(/\*(.+?)\*/g, '$1');
      resultPlain = resultPlain.replace(/_(.+?)_/g, '$1');
    }

    // Remove em dashes
    if (opts.removeEmDashes) {
      resultPlain = resultPlain.replace(/[—–]/g, '-');
    }

    // Fix spacing
    if (opts.fixSpacing) {
      resultPlain = resultPlain.replace(/ {2,}/g, ' ');
      resultPlain = resultPlain.split('\n').map(line => line.trim()).join('\n');
      resultPlain = resultPlain.replace(/\s+$/gm, '');
    }

    // Normalize punctuation
    if (opts.normalizePunctuation) {
      resultPlain = resultPlain.replace(/\s+([.,;:!?])/g, '$1');
      resultPlain = resultPlain.replace(/([!?]){2,}/g, '$1');
      resultPlain = resultPlain.replace(/\.{4,}/g, '...');
      resultPlain = resultPlain.replace(/([.,;:!?])([A-Za-z])/g, '$1 $2');
    }

    // Fix line breaks
    if (opts.fixLineBreaks) {
      resultPlain = resultPlain.replace(/\n{3,}/g, '\n\n');
      resultPlain = resultPlain.trim();
    }

    if (!opts.keepParagraphStructure && opts.convertToPlainText) {
      resultPlain = resultPlain.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    }

    // Restore bold patterns using Unicode bold (only if NOT removing bold)
    let formattedResult = resultPlain;
    let plainResult = resultPlain;

    if (!opts.removeBold && !opts.convertToPlainText) {
      boldPatterns.forEach(({ placeholder, content }) => {
        const escapedPlaceholder = placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const boldContent = toBoldUnicode(content);
        formattedResult = formattedResult.replace(new RegExp(escapedPlaceholder, 'g'), boldContent);
        plainResult = plainResult.replace(new RegExp(escapedPlaceholder, 'g'), content);
      });
    } else {
      // If removing bold, convert Unicode bold back to regular text
      boldPatterns.forEach(({ placeholder, content }) => {
        const escapedPlaceholder = placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        formattedResult = formattedResult.replace(new RegExp(escapedPlaceholder, 'g'), content);
        plainResult = plainResult.replace(new RegExp(escapedPlaceholder, 'g'), content);
      });
    }

    // Convert any remaining Unicode bold to regular text if removing bold
    if (opts.removeBold) {
      formattedResult = fromBoldUnicode(formattedResult);
      plainResult = fromBoldUnicode(plainResult);
    }

    return { formatted: formattedResult, plain: plainResult };
  };

  // Update output when input or options change
  useEffect(() => {
    if (inputHtml || inputPlainText) {
      const { formatted, plain } = cleanText(inputHtml, inputPlainText, options, detectedArtifacts);
      setOutput(formatted);
      setPlainOutput(plain);
    } else {
      setOutput('');
      setPlainOutput('');
    }
  }, [inputHtml, inputPlainText, options, detectedArtifacts]);

  const handlePasteExample = () => {
    const html = EXAMPLE_TEXT.replace(/\n/g, '<br>');
    const artifacts = detectArtifacts(html, EXAMPLE_TEXT);
    setDetectedArtifacts(artifacts);

    const processedHtml = wrapArtifactsInHtml(html, artifacts);

    if (inputEditorRef.current) {
      inputEditorRef.current.innerHTML = processedHtml;
      setInputHtml(processedHtml);
      setInputPlainText(EXAMPLE_TEXT);
    }
  };

  const handleClear = () => {
    if (inputEditorRef.current) {
      inputEditorRef.current.innerHTML = '';
    }
    setInputHtml('');
    setInputPlainText('');
    setOutput('');
    setPlainOutput('');
    setDetectedArtifacts([]);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(plainOutput || output.replace(/<\/?strong>/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([plainOutput || output.replace(/<\/?strong>/g, '')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cleaned-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const applyPreset = (preset: string) => {
    switch (preset) {
      case 'default':
        setOptions(DEFAULT_OPTIONS);
        break;
      case 'plain':
        setOptions({
          ...DEFAULT_OPTIONS,
          removeBold: true,
          convertToPlainText: true,
          keepParagraphStructure: false,
        });
        break;
      case 'social':
        setOptions({
          ...DEFAULT_OPTIONS,
          removeEmojis: true,
          removeHashtags: true,
          removeBulletIcons: true,
          removeSources: true,
          keepParagraphStructure: true,
        });
        break;
      case 'article':
        setOptions({
          ...DEFAULT_OPTIONS,
          removeEmojis: true,
          removeHashtags: true,
          removeBulletIcons: true,
          removeSourceLabels: true,
          removeSources: false,
          removeBold: false,
          keepParagraphStructure: true,
        });
        break;
      case 'reset':
        setOptions({
          removeMarkdown: false,
          removeBold: false,
          removeEmojis: false,
          removeHashtags: false,
          removeSourceLabels: false,
          removeSources: false,
          removeEmDashes: false,
          removeBulletIcons: false,
          fixSpacing: false,
          fixLineBreaks: false,
          normalizePunctuation: false,
          convertToPlainText: false,
          keepParagraphStructure: false,
        });
        setDetectedArtifacts(prev => prev.map(a => ({ ...a, isRemoved: false })));
        break;
    }
  };

  // Artifact management functions
  const toggleArtifact = (id: string) => {
    setDetectedArtifacts(prev =>
      prev.map(a => a.id === id ? { ...a, isRemoved: !a.isRemoved } : a)
    );
  };

  const removeAllByType = (type: DetectedArtifact['type']) => {
    setDetectedArtifacts(prev =>
      prev.map(a => a.type === type ? { ...a, isRemoved: true } : a)
    );
  };

  const restoreAllByType = (type: DetectedArtifact['type']) => {
    setDetectedArtifacts(prev =>
      prev.map(a => a.type === type ? { ...a, isRemoved: false } : a)
    );
  };

  // Group artifacts by type
  const groupedArtifacts = detectedArtifacts.reduce((acc, artifact) => {
    if (!acc[artifact.type]) {
      acc[artifact.type] = [];
    }
    acc[artifact.type].push(artifact);
    return acc;
  }, {} as Record<string, DetectedArtifact[]>);

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      source: 'Sources',
      hashtag: 'Hashtags',
      emoji: 'Emojis',
      label: 'Labels',
      bullet: 'Bullets',
      promo: 'Promo Lines',
      sectionHeading: 'Section Headings',
    };
    return labels[type] || type;
  };

  const inputWordCount = inputPlainText.trim() ? inputPlainText.trim().split(/\s+/).length : 0;
  const outputWordCount = plainOutput.trim() ? plainOutput.trim().split(/\s+/).length : 0;
  const inputCharCount = inputPlainText.length;
  const outputCharCount = plainOutput.length;

  return (
    <div className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
            <Sparkles className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            AI Text Cleaner
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Paste AI-generated text and instantly detect and remove artifacts like sources, hashtags, emojis, labels, and more.
            Review detected items individually or use bulk cleanup options.
          </p>
        </div>

        {/* Preset Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <Button onClick={() => applyPreset('default')} variant="outline" size="sm">
            Default Cleanup
          </Button>
          <Button onClick={() => applyPreset('plain')} variant="outline" size="sm">
            Plain Text
          </Button>
          <Button onClick={() => applyPreset('social')} variant="outline" size="sm">
            Social Cleanup
          </Button>
          <Button onClick={() => applyPreset('article')} variant="outline" size="sm">
            Article Cleanup
          </Button>
          <Button onClick={() => applyPreset('reset')} variant="outline" size="sm">
            Reset
          </Button>
        </div>

        {/* Options Panel */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Cleaning Options</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeMarkdown"
                checked={options.removeMarkdown}
                onCheckedChange={(checked) => setOptions({ ...options, removeMarkdown: checked as boolean })}
              />
              <Label htmlFor="removeMarkdown" className="text-sm cursor-pointer">
                Remove markdown
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeBold"
                checked={options.removeBold}
                onCheckedChange={(checked) => setOptions({ ...options, removeBold: checked as boolean })}
              />
              <Label htmlFor="removeBold" className="text-sm cursor-pointer">
                Remove bold text
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeEmojis"
                checked={options.removeEmojis}
                onCheckedChange={(checked) => setOptions({ ...options, removeEmojis: checked as boolean })}
              />
              <Label htmlFor="removeEmojis" className="text-sm cursor-pointer">
                Remove emojis
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeHashtags"
                checked={options.removeHashtags}
                onCheckedChange={(checked) => setOptions({ ...options, removeHashtags: checked as boolean })}
              />
              <Label htmlFor="removeHashtags" className="text-sm cursor-pointer">
                Remove hashtags
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeEmDashes"
                checked={options.removeEmDashes}
                onCheckedChange={(checked) => setOptions({ ...options, removeEmDashes: checked as boolean })}
              />
              <Label htmlFor="removeEmDashes" className="text-sm cursor-pointer">
                Remove em dashes
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeSourceLabels"
                checked={options.removeSourceLabels}
                onCheckedChange={(checked) => setOptions({ ...options, removeSourceLabels: checked as boolean })}
              />
              <Label htmlFor="removeSourceLabels" className="text-sm cursor-pointer">
                Remove source labels
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeSources"
                checked={options.removeSources}
                onCheckedChange={(checked) => setOptions({ ...options, removeSources: checked as boolean })}
              />
              <Label htmlFor="removeSources" className="text-sm cursor-pointer">
                Remove sources
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="removeBulletIcons"
                checked={options.removeBulletIcons}
                onCheckedChange={(checked) => setOptions({ ...options, removeBulletIcons: checked as boolean })}
              />
              <Label htmlFor="removeBulletIcons" className="text-sm cursor-pointer">
                Remove bullet icons
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="fixSpacing"
                checked={options.fixSpacing}
                onCheckedChange={(checked) => setOptions({ ...options, fixSpacing: checked as boolean })}
              />
              <Label htmlFor="fixSpacing" className="text-sm cursor-pointer">
                Fix spacing
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="fixLineBreaks"
                checked={options.fixLineBreaks}
                onCheckedChange={(checked) => setOptions({ ...options, fixLineBreaks: checked as boolean })}
              />
              <Label htmlFor="fixLineBreaks" className="text-sm cursor-pointer">
                Fix line breaks
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="normalizePunctuation"
                checked={options.normalizePunctuation}
                onCheckedChange={(checked) => setOptions({ ...options, normalizePunctuation: checked as boolean })}
              />
              <Label htmlFor="normalizePunctuation" className="text-sm cursor-pointer">
                Normalize punctuation
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="convertToPlainText"
                checked={options.convertToPlainText}
                onCheckedChange={(checked) => setOptions({ ...options, convertToPlainText: checked as boolean })}
              />
              <Label htmlFor="convertToPlainText" className="text-sm cursor-pointer">
                Convert to plain text
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="keepParagraphStructure"
                checked={options.keepParagraphStructure}
                onCheckedChange={(checked) => setOptions({ ...options, keepParagraphStructure: checked as boolean })}
              />
              <Label htmlFor="keepParagraphStructure" className="text-sm cursor-pointer">
                Keep paragraph structure
              </Label>
            </div>
          </div>
        </div>

        {/* Tool Interface */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Input Panel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-semibold text-gray-900">Input Text</Label>
              <div className="flex gap-2">
                <Button onClick={handlePasteExample} variant="outline" size="sm">
                  Paste Example
                </Button>
                <Button onClick={handleClear} variant="outline" size="sm">
                  Clear
                </Button>
              </div>
            </div>
            <div
              ref={inputEditorRef}
              contentEditable
              onPaste={handlePaste}
              onInput={handleInput}
              className="min-h-[400px] p-4 bg-gray-50 rounded-lg border border-gray-200 overflow-auto focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-sm"
              style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
              suppressContentEditableWarning
            />
            <div className="mt-3 flex gap-4 text-xs text-gray-500">
              <span>{inputWordCount} words</span>
              <span>{inputCharCount} characters</span>
            </div>
          </div>

          {/* Output Panel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-semibold text-gray-900">Cleaned Output</Label>
              <div className="flex gap-2">
                <Button onClick={handleCopy} variant="outline" size="sm" disabled={!output}>
                  <Copy className="w-4 h-4 mr-1" />
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
                <Button onClick={handleDownload} variant="outline" size="sm" disabled={!output}>
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </div>
            <div className="min-h-[400px] p-4 bg-gray-50 rounded-lg border border-gray-200 overflow-auto">
              {output ? (
                <div className="text-output font-mono text-sm whitespace-pre-wrap break-words">
                  {output}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">Your cleaned text will appear here...</p>
              )}
            </div>
            <div className="mt-3 flex gap-4 text-xs text-gray-500">
              <span>{outputWordCount} words</span>
              <span>{outputCharCount} characters</span>
            </div>
          </div>
        </div>

        {/* Detected Artifacts Panel */}
        {detectedArtifacts.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Detected Artifacts</h3>
            <div className="space-y-4">
              {Object.entries(groupedArtifacts).map(([type, artifacts]) => {
                const activeCount = artifacts.filter(a => !a.isRemoved).length;
                const totalCount = artifacts.length;

                return (
                  <div key={type} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-800">
                        {getTypeLabel(type)} ({activeCount}/{totalCount})
                      </h4>
                      <div className="flex gap-2">
                        {activeCount > 0 && (
                          <Button
                            onClick={() => removeAllByType(type as DetectedArtifact['type'])}
                            variant="outline"
                            size="sm"
                          >
                            Remove All
                          </Button>
                        )}
                        {activeCount < totalCount && (
                          <Button
                            onClick={() => restoreAllByType(type as DetectedArtifact['type'])}
                            variant="outline"
                            size="sm"
                          >
                            Restore All
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {artifacts.map(artifact => (
                        <Badge
                          key={artifact.id}
                          variant={artifact.isRemoved ? 'outline' : 'secondary'}
                          className={`cursor-pointer transition-all ${
                            artifact.isRemoved ? 'opacity-50 line-through' : ''
                          }`}
                          onClick={() => toggleArtifact(artifact.id)}
                        >
                          <span className="mr-2">{artifact.value}</span>
                          <X className="w-3 h-3" />
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-brand-orange" />
            <span>No login required</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-orange" />
            <span>Instant in-browser processing</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-brand-orange">✓</span>
            <span>Works with ChatGPT, Claude, Gemini, and more</span>
          </div>
        </div>
      </div>
    </div>
  );
}
