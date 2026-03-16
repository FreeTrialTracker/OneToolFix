export interface NavLink {
  href: string;
  label: string;
}

export interface FooterSection {
  heading: string;
  links: NavLink[];
}

export const primaryNav: NavLink[] = [
  { href: '/tools', label: 'Tools' },
  { href: '/categories', label: 'Categories' },
  { href: '/free-online-tools-directory', label: 'Directory' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const footerSections: FooterSection[] = [
  {
    heading: 'Text Tools',
    links: [
      { href: '/tools/remove-markdown-formatting', label: 'Remove Markdown Formatting' },
      { href: '/tools/word-counter', label: 'Word Counter' },
      { href: '/tools/text-case-converter', label: 'Text Case Converter' },
      { href: '/tools/find-and-replace', label: 'Find and Replace' },
      { href: '/tools/duplicate-line-remover', label: 'Duplicate Line Remover' },
      { href: '/tools/remove-extra-spaces', label: 'Remove Extra Spaces' },
    ],
  },
  {
    heading: 'Categories',
    links: [
      { href: '/categories/text-tools', label: 'Text Tools' },
      { href: '/categories/seo-tools', label: 'SEO Tools' },
      { href: '/categories/data-tools', label: 'Data Tools' },
      { href: '/categories/code-tools', label: 'Code Tools' },
      { href: '/categories/web-tools', label: 'Web Tools' },
      { href: '/categories/ai-text-tools', label: 'AI Text Tools' },
    ],
  },
  {
    heading: 'Dev & SEO Tools',
    links: [
      { href: '/tools/json-formatter', label: 'JSON Formatter' },
      { href: '/tools/meta-tag-generator', label: 'Meta Tag Generator' },
      { href: '/tools/csv-to-json-converter', label: 'CSV to JSON Converter' },
      { href: '/tools/regex-tester', label: 'Regex Tester' },
      { href: '/tools/jwt-decoder', label: 'JWT Decoder' },
      { href: '/tools/keyword-density-checker', label: 'Keyword Density Checker' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/free-online-tools-directory', label: 'Directory' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms-of-service', label: 'Terms of Service' },
      { href: '/disclaimer', label: 'Disclaimer' },
    ],
  },
];
