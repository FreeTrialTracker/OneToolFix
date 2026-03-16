import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Linkedin } from 'lucide-react';
import { generateArticleSchema } from '@/lib/structuredData';

export const metadata: Metadata = {
  title: 'Best Grammar Checker Tools in 2026 - Complete Guide',
  description: 'Discover the best free grammar checker tools for catching spelling errors, grammatical mistakes, and style issues. Compare Grammarly, LanguageTool, ProWritingAid, and more.',
  alternates: {
    canonical: '/blog/best-grammar-checker-tools',
  },
  openGraph: {
    title: 'Best Grammar Checker Tools in 2026 - Complete Guide',
    description: 'Discover the best free grammar checker tools for catching spelling errors, grammatical mistakes, and style issues.',
    url: 'https://onetoolfix.com/blog/best-grammar-checker-tools',
    type: 'article',
    publishedTime: '2026-03-09',
  },
};

export default function BestGrammarCheckerTools() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateArticleSchema(
          'Best Grammar Checker Tools in 2026 - Complete Guide',
          'Discover the best free grammar checker tools for catching spelling errors, grammatical mistakes, and style issues.',
          'best-grammar-checker-tools',
          '2026-03-09'
        )) }}
      />
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="mb-8">
            <Link href="/blog" className="text-sm text-brand-orange hover:text-brand-orange-hover font-medium">
              ← Back to Blog
            </Link>
          </div>

          <article>
            <header className="mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Best Grammar Checker Tools in 2026: Complete Guide
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <div className="flex items-center text-gray-700">
                  <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    ML
                  </div>
                  <div>
                    <div className="font-semibold">Matthew Lin</div>
                    <a href="https://www.linkedin.com/in/matthew-lin-profilepage/" target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-blue-600 hover:text-blue-700">
                      <Linkedin className="w-4 h-4 mr-1" />
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-2" />
                  <time dateTime="2026-03-09">March 9, 2026</time>
                </div>
              </div>

              <p className="text-xl text-gray-700 leading-relaxed">
                Grammar mistakes undermine credibility and distract readers. This comprehensive guide covers the best free grammar checker tools that catch spelling errors, grammatical mistakes, punctuation problems, and style issues automatically.
              </p>
            </header>

            <div className="prose prose-gray max-w-none">
              <nav className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-12">
                <h2 className="text-xl font-semibold mb-4">Table of Contents</h2>
                <ul className="space-y-2">
                  <li><a href="#introduction" className="text-brand-orange hover:text-brand-orange-hover">Introduction</a></li>
                  <li><a href="#grammarly" className="text-brand-orange hover:text-brand-orange-hover">Grammarly Free</a></li>
                  <li><a href="#languagetool" className="text-brand-orange hover:text-brand-orange-hover">LanguageTool</a></li>
                  <li><a href="#prowritingaid" className="text-brand-orange hover:text-brand-orange-hover">ProWritingAid Free</a></li>
                  <li><a href="#ginger" className="text-brand-orange hover:text-brand-orange-hover">Ginger Software</a></li>
                  <li><a href="#hemingway" className="text-brand-orange hover:text-brand-orange-hover">Hemingway Editor</a></li>
                  <li><a href="#conclusion" className="text-brand-orange hover:text-brand-orange-hover">Conclusion</a></li>
                </ul>
              </nav>

              <h2 id="introduction" className="text-2xl font-semibold mb-4 mt-8">Introduction</h2>
              <p className="text-gray-700 mb-4">
                Grammar checking has evolved from simple spell checkers to sophisticated AI-powered systems that understand context, tone, and style. Modern grammar checkers identify not just obvious spelling mistakes but also complex grammatical errors, punctuation problems, word choice issues, and stylistic inconsistencies that human proofreaders might miss.
              </p>
              <p className="text-gray-700 mb-4">
                Professional writing quality no longer requires expensive editors or language experts. Free grammar checkers now provide instant feedback as you type, explaining errors and suggesting corrections with context-aware intelligence. These tools work across email clients, web browsers, word processors, and mobile devices, ensuring consistent writing quality everywhere.
              </p>
              <p className="text-gray-700 mb-4">
                This guide focuses on free grammar checking tools that deliver real value without subscription requirements. Whether you are a student writing essays, a professional crafting business communications, a content creator producing blog posts, or a non-native English speaker improving language skills, these tools help eliminate embarrassing mistakes and improve writing clarity.
              </p>
              <p className="text-gray-700 mb-4">
                For comprehensive coverage of all writing tools including AI assistants and paraphrasing, see our complete guide to <Link href="/blog/best-writing-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">best writing tools</Link>.
              </p>

              <h2 id="grammarly" className="text-2xl font-semibold mb-4 mt-12">Grammarly Free</h2>
              <p className="text-gray-700 mb-4">
                Grammarly has become the dominant grammar checking tool with over 30 million daily users. The free version provides comprehensive grammar and spelling checking with real-time corrections across all your writing platforms through browser extensions, desktop apps, and mobile keyboards.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Overview</h3>
              <p className="text-gray-700 mb-4">
                Grammarly analyzes your writing in real-time, identifying errors and suggesting corrections with detailed explanations. The free tier catches critical spelling mistakes, basic grammar errors, and punctuation problems. Browser extensions work across Gmail, Google Docs, social media platforms, and virtually any text input on the web. The system learns from corrections and adapts to your writing style over time.
              </p>
              <p className="text-gray-700 mb-4">
                The tool provides underlined suggestions that you can review and accept with a single click. Each suggestion includes an explanation of why the change improves your writing, helping users learn grammar rules through practical application. Grammarly also offers tone detection on the free tier, indicating whether writing comes across as formal, casual, confident, or other emotional tones.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Pros</h3>
              <p className="text-gray-700 mb-4">
                Grammarly's free tier remains highly functional for everyday writing needs. The tool catches most spelling and grammar errors that matter for professional communication. Browser extensions integrate seamlessly into your workflow without requiring you to copy-paste text into separate applications. The mobile keyboard brings grammar checking to smartphones and tablets.
              </p>
              <p className="text-gray-700 mb-4">
                Explanations for each suggestion help users understand grammar rules and improve writing skills over time rather than just mechanically accepting corrections. The interface is intuitive and non-intrusive, with suggestions appearing inline without disrupting the writing flow. Performance is generally fast, with suggestions appearing within seconds of typing.
              </p>
              <p className="text-gray-700 mb-4">
                Cross-platform availability means you get consistent grammar checking whether writing emails on desktop, posting on social media, or messaging on mobile. The personal dictionary feature allows adding custom words that Grammarly should not flag as errors, useful for industry jargon, proper nouns, or technical terminology.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Cons</h3>
              <p className="text-gray-700 mb-4">
                The free tier is limited compared to Grammarly Premium, which offers advanced features like vocabulary enhancement suggestions, clarity improvements, tone adjustments, plagiarism detection, and style-specific writing guides. Free users see notifications about premium features they cannot access, which can feel like constant upselling.
              </p>
              <p className="text-gray-700 mb-4">
                Grammarly can be overly aggressive with suggestions, sometimes flagging stylistic choices as errors or suggesting changes that alter meaning or intended tone. The tool processes all text through cloud servers, raising privacy concerns for sensitive documents. Some users report browser extensions slowing down web applications or interfering with other tools.
              </p>
              <p className="text-gray-700 mb-4">
                Context understanding is not perfect. Grammarly occasionally misses errors that human readers would catch or suggests incorrect changes based on misunderstanding the intended meaning. The tool works best with standard English and struggles with creative writing, poetry, or highly technical content that deliberately breaks grammatical conventions.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Best Use Case</h3>
              <p className="text-gray-700 mb-4">
                Grammarly Free is essential for anyone writing regularly in English across email, social media, documents, and web applications. It is particularly valuable for non-native English speakers who need consistent grammar support and for professionals who cannot afford embarrassing typos in business communications. Students benefit from the educational explanations that help improve grammar understanding alongside catching errors in essays and assignments.
              </p>

              <h2 id="languagetool" className="text-2xl font-semibold mb-4 mt-12">LanguageTool</h2>
              <p className="text-gray-700 mb-4">
                LanguageTool provides open-source grammar checking with strong privacy protections and support for over 20 languages. The free version offers comprehensive grammar, style, and spell checking without the artificial limitations found in some competitors.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Overview</h3>
              <p className="text-gray-700 mb-4">
                LanguageTool checks grammar, spelling, and style across multiple languages with browser extensions for Chrome, Firefox, Safari, and Edge, plus desktop applications and Microsoft Office add-ins. The open-source foundation means you can review the code, contribute improvements, or even self-host the service for complete privacy control.
              </p>
              <p className="text-gray-700 mb-4">
                The tool identifies errors and suggests corrections with explanations, similar to Grammarly but with a focus on transparency and user control. LanguageTool supports style checking including redundancy detection, passive voice identification, and readability suggestions. The free tier allows checking up to 20,000 characters per text field with unlimited text fields per day.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Pros</h3>
              <p className="text-gray-700 mb-4">
                Open-source transparency provides confidence that your data is not being exploited or misused. The privacy-focused approach means you can even run LanguageTool on your own server for complete data control, making it suitable for confidential business or legal documents. Multilingual support makes it invaluable for writers working in languages beyond English.
              </p>
              <p className="text-gray-700 mb-4">
                The free tier is generous compared to competitors, with no artificial restrictions designed to push users toward paid plans. Browser extensions work across major platforms without significant performance impact. Active open-source community means continuous improvements and bug fixes from contributors worldwide.
              </p>
              <p className="text-gray-700 mb-4">
                LanguageTool respects user privacy by not storing your text on servers longer than necessary for processing. The tool works offline when self-hosted, ensuring grammar checking even without internet connectivity. Integration with popular platforms like Google Docs, LibreOffice, and Microsoft Word brings grammar checking directly into your writing environment.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Cons</h3>
              <p className="text-gray-700 mb-4">
                LanguageTool's English grammar checking is not quite as sophisticated as Grammarly's, occasionally missing subtle errors or providing less helpful suggestions. The interface, while functional, feels less polished than commercial competitors. Smaller user base means fewer refinements from aggregate usage data.
              </p>
              <p className="text-gray-700 mb-4">
                Premium features like advanced punctuation checking, style improvements, and additional language varieties require paid subscriptions. The character limit of 20,000 per check, while generous, can be restrictive for long-form content like theses or ebooks. Integration options are fewer compared to market leaders.
              </p>
              <p className="text-gray-700 mb-4">
                Self-hosting, while offering privacy benefits, requires technical knowledge and server resources that not all users possess. Some advanced features available in the commercial version create a tiered experience similar to Grammarly's free vs premium distinction.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Best Use Case</h3>
              <p className="text-gray-700 mb-4">
                LanguageTool excels for privacy-conscious writers, especially those handling sensitive information who want control over their data. It is ideal for multilingual writers who need grammar checking across multiple languages without purchasing separate tools. Open-source enthusiasts and organizations concerned about proprietary software dependencies will appreciate the transparency and self-hosting options.
              </p>

              <h2 id="prowritingaid" className="text-2xl font-semibold mb-4 mt-12">ProWritingAid Free</h2>
              <p className="text-gray-700 mb-4">
                ProWritingAid combines grammar checking with in-depth writing style analysis, making it popular among fiction writers, academics, and content creators who want more than basic error detection.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Overview</h3>
              <p className="text-gray-700 mb-4">
                ProWritingAid analyzes text for grammar errors, spelling mistakes, style issues, readability problems, overused words, clichés, redundancies, vague language, and more. The free version allows checking up to 500 words at a time through their web editor, making it suitable for shorter content pieces or paragraph-by-paragraph editing.
              </p>
              <p className="text-gray-700 mb-4">
                The tool provides detailed reports on different aspects of writing quality including grammar, style, overused words, clichés, sticky sentences, readability, and more. Each report highlights issues with color-coded severity levels and offers suggestions for improvement. ProWritingAid integrates with Microsoft Word, Google Docs, Scrivener, and other writing applications through browser extensions and desktop apps.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Pros</h3>
              <p className="text-gray-700 mb-4">
                ProWritingAid goes beyond basic grammar checking to analyze writing style, making it valuable for authors and content creators focused on quality. The detailed reports help identify patterns in your writing that need improvement, like overreliance on adverbs or excessive use of passive voice. Free tier provides substantial functionality despite the word count limit.
              </p>
              <p className="text-gray-700 mb-4">
                Integration with Scrivener and other writing-specific tools makes ProWritingAid particularly useful for novelists and long-form content creators. The educational approach with explanations helps writers develop better skills over time. Multiple report types allow focusing on specific aspects of writing quality.
              </p>
              <p className="text-gray-700 mb-4">
                The tool understands context better than many competitors when analyzing style and readability. Customization options allow adjusting the tool's aggressiveness and focus areas. The free web editor works without installation, providing immediate access for quick checks.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Cons</h3>
              <p className="text-gray-700 mb-4">
                The 500-word limit on the free tier significantly restricts usage, requiring breaking longer documents into chunks for analysis. Most advanced features require the premium version, including plagiarism checking, integration plugins, and unlimited word counts. The tool can be overwhelming for casual users due to the extensive analysis and numerous reports.
              </p>
              <p className="text-gray-700 mb-4">
                Processing speed is slower than competitors, especially when running comprehensive analysis across all report types. The interface, while feature-rich, has a steeper learning curve than simpler tools. Browser extension functionality is limited compared to the desktop application.
              </p>
              <p className="text-gray-700 mb-4">
                ProWritingAid's grammar checking, while solid, is not as strong as Grammarly's for basic error detection. The focus on style analysis means some users may find it overkill when they just need quick grammar checks. Premium version is expensive compared to competitors.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Best Use Case</h3>
              <p className="text-gray-700 mb-4">
                ProWritingAid Free works best for fiction writers, content creators, and academics who need detailed style analysis beyond basic grammar checking. It is ideal for editing short-form content like blog posts, social media updates, or individual document sections where the 500-word limit is not restrictive. Writers serious about improving their craft will benefit from the educational approach and comprehensive reports.
              </p>

              <h2 id="ginger" className="text-2xl font-semibold mb-4 mt-12">Ginger Software</h2>
              <p className="text-gray-700 mb-4">
                Ginger Software provides grammar and spell checking with particular strength in context-based corrections. The free version offers basic grammar checking with some limitations on features and usage.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Overview</h3>
              <p className="text-gray-700 mb-4">
                Ginger uses patented technology to analyze text in full sentence context rather than word-by-word, allowing it to catch errors that other checkers miss. The tool identifies spelling mistakes, grammar errors, and misused words while suggesting corrections based on the intended meaning. Browser extensions, desktop applications, and mobile keyboards bring Ginger's capabilities across platforms.
              </p>
              <p className="text-gray-700 mb-4">
                The free tier provides essential grammar and spell checking for short texts, though with limitations on the number of checks per month. Ginger also includes a sentence rephraser, translator, and personal trainer feature that analyzes your common mistakes to provide personalized learning.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Pros</h3>
              <p className="text-gray-700 mb-4">
                Context-based analysis helps Ginger catch errors that simpler checkers miss, particularly with homonyms and words that are spelled correctly but used incorrectly. The sentence rephraser helps users express ideas more clearly. Translation capabilities make it useful for multilingual writers.
              </p>
              <p className="text-gray-700 mb-4">
                Personal trainer feature provides value beyond error correction by helping users learn from mistakes and improve writing skills. Browser extensions work across major platforms. Mobile keyboard brings grammar checking to smartphones for composing messages and emails on the go.
              </p>
              <p className="text-gray-700 mb-4">
                The interface is clean and easy to understand without overwhelming users with complex analysis. Processing speed is generally fast for quick grammar checks. The tool handles conversational writing styles better than some academic-focused competitors.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Cons</h3>
              <p className="text-gray-700 mb-4">
                Free tier is heavily limited compared to competitors, with restrictions on the number of grammar checks per month and character limits per check. Most useful features require the premium version. The aggressive upselling can be frustrating for free users.
              </p>
              <p className="text-gray-700 mb-4">
                Ginger's grammar checking, while contextually aware, is not as comprehensive as Grammarly or ProWritingAid for catching all error types. The tool sometimes suggests unnecessary changes or misinterprets intended meaning. Browser extension can be intrusive with popups and notifications.
              </p>
              <p className="text-gray-700 mb-4">
                Limited integration options compared to market leaders. The personal trainer and translator features, while interesting, feel like add-ons rather than core functionality. Some users report inconsistent performance across different platforms.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Best Use Case</h3>
              <p className="text-gray-700 mb-4">
                Ginger Free works for light users who need occasional grammar checking for short texts like emails or social media posts. The context-aware analysis makes it valuable for non-native English speakers struggling with commonly confused words. Writers who benefit from the rephraser and translation features may find the free tier useful despite its limitations.
              </p>

              <h2 id="hemingway" className="text-2xl font-semibold mb-4 mt-12">Hemingway Editor</h2>
              <p className="text-gray-700 mb-4">
                Hemingway Editor takes a different approach than traditional grammar checkers, focusing on clarity, readability, and conciseness. The free web version provides full functionality without registration requirements.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Overview</h3>
              <p className="text-gray-700 mb-4">
                Hemingway analyzes text for readability using color-coded highlights to identify complex sentences, passive voice, adverb overuse, and simpler word alternatives. The tool calculates a readability grade level based on sentence length and word complexity. Unlike traditional grammar checkers that focus on correctness, Hemingway emphasizes clarity and simplicity.
              </p>
              <p className="text-gray-700 mb-4">
                The web version works entirely in-browser with no account required. Users paste or type text into the editor, and Hemingway immediately highlights issues using different colors for different problem types. Yellow highlights indicate hard-to-read sentences, red indicates very hard-to-read sentences, purple identifies simpler alternatives, blue marks adverbs, and green shows passive voice.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Pros</h3>
              <p className="text-gray-700 mb-4">
                Completely free web version with no registration, word limits, or usage restrictions. The focus on readability helps writers create clear, accessible content that readers can easily understand. Color-coded visual highlighting makes problems immediately obvious without reading through lists of suggestions.
              </p>
              <p className="text-gray-700 mb-4">
                Encourages concise, direct writing by flagging complex sentences and unnecessary words. Readability grade level provides objective measurement of text complexity. Simple, distraction-free interface helps writers focus on improving clarity. Desktop app available for purchase if you want offline access.
              </p>
              <p className="text-gray-700 mb-4">
                Hemingway works well for business writing, blog posts, and content marketing where clarity and readability matter more than formal grammar rules. The tool processes text instantly without sending data to cloud servers, addressing privacy concerns. No browser extension needed since it is a standalone web app.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Cons</h3>
              <p className="text-gray-700 mb-4">
                Limited grammar checking compared to dedicated grammar tools. Spell checking is basic without the sophisticated corrections offered by competitors. No browser integration means you must copy-paste text rather than getting inline suggestions as you type.
              </p>
              <p className="text-gray-700 mb-4">
                Hemingway can be overly aggressive about simplification, sometimes suggesting changes that remove nuance or sophistication from writing. The tool works best for plain language communication but may not suit academic writing, legal documents, or technical content requiring precise terminology. No mobile version limits accessibility.
              </p>
              <p className="text-gray-700 mb-4">
                Desktop app requires one-time purchase, unusual in an era of free browser-based tools. No collaboration features or document management. The focus solely on readability means it cannot replace comprehensive grammar checkers for error detection.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-8">Best Use Case</h3>
              <p className="text-gray-700 mb-4">
                Hemingway Editor excels for writers creating content for general audiences who prioritize clarity over formal correctness. It is perfect for blog posts, business communications, marketing copy, and any writing where readability matters. Use it alongside traditional grammar checkers for comprehensive editing that addresses both correctness and clarity.
              </p>

              <h2 id="conclusion" className="text-2xl font-semibold mb-4 mt-12">Conclusion</h2>
              <p className="text-gray-700 mb-4">
                Grammar checker tools have transformed from simple spell checkers into sophisticated AI-powered assistants that improve writing quality across grammar, style, and readability. The free tools covered in this guide provide substantial value without subscription requirements, making professional editing capabilities accessible to everyone.
              </p>
              <p className="text-gray-700 mb-4">
                Choosing the right grammar checker depends on your specific needs. Grammarly Free offers the most comprehensive all-around solution with excellent browser integration. LanguageTool provides privacy-focused checking with multilingual support. ProWritingAid delivers detailed style analysis for serious writers. Ginger offers context-aware corrections. Hemingway emphasizes clarity and readability over traditional grammar rules.
              </p>
              <p className="text-gray-700 mb-4">
                Consider using multiple tools for comprehensive editing. Run text through Grammarly or LanguageTool for grammar and spelling corrections, then check readability with Hemingway, and finally analyze style with ProWritingAid. Each tool has different strengths that complement rather than duplicate functionality.
              </p>
              <p className="text-gray-700 mb-4">
                Remember that grammar checkers are assistants, not replacements for human judgment. Review suggested changes critically rather than accepting all corrections automatically. Sometimes breaking grammar rules intentionally creates better writing. Use these tools to catch mistakes and improve clarity while maintaining your unique voice and style.
              </p>

              <div className="bg-brand-orange/10 border-l-4 border-brand-orange p-6 my-8">
                <h3 className="text-lg font-semibold mb-2">Related Reading</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/blog/best-writing-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                      Best Writing Tools - Complete Guide →
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/best-ai-writing-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                      Best AI Writing Tools →
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/best-paraphrasing-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                      Best Paraphrasing Tools →
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/best-readability-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                      Best Readability Tools →
                    </Link>
                  </li>
                  <li>
                    <Link href="/categories/writing-tools" className="text-brand-orange hover:text-brand-orange-hover font-medium">
                      Browse All Writing Tools →
                    </Link>
                  </li>
                </ul>
              </div>

              <p className="text-gray-700 mb-4 mt-8">
                Explore more browser-based utilities in our complete <Link href="/free-online-tools-directory" className="text-brand-orange hover:text-brand-orange-hover font-medium">free online tools directory</Link>.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
