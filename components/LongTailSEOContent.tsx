interface LongTailSEOContentProps {
  h1: string;
  intro: string;
  whatItDoes: string;
  howToUse: string[];
  example: {
    title: string;
    description: string;
  };
  whyUseful: string[];
  mainToolName: string;
  mainToolSlug: string;
}

export default function LongTailSEOContent({
  h1,
  intro,
  whatItDoes,
  howToUse,
  example,
  whyUseful,
  mainToolName,
  mainToolSlug
}: LongTailSEOContentProps) {
  return (
    <div className="prose prose-gray max-w-none">
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">What This Tool Does</h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        {whatItDoes}
      </p>
      <p className="text-gray-700 mb-6 leading-relaxed">
        This specialized version of our <a href={`/tools/${mainToolSlug}`} className="text-brand-orange hover:text-brand-orange-hover font-medium">{mainToolName}</a> is optimized for this specific use case, providing the exact functionality you need without unnecessary features or complexity.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">How to Use This Tool</h2>
      <p className="text-gray-700 mb-3 leading-relaxed">
        Using this tool is straightforward:
      </p>
      <ol className="list-decimal list-inside space-y-2 mb-6 text-gray-700">
        {howToUse.map((step, index) => (
          <li key={index} className="leading-relaxed">{step}</li>
        ))}
      </ol>
      <p className="text-gray-700 mb-6 leading-relaxed">
        All processing happens instantly in your browser, ensuring your content remains private and results appear without delay.
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">Example Use Case</h2>
      <p className="text-gray-700 mb-3 leading-relaxed">
        <strong>{example.title}</strong>
      </p>
      <p className="text-gray-700 mb-6 leading-relaxed">
        {example.description}
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mb-4 mt-10">Why This Tool Is Useful</h2>
      <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
        {whyUseful.map((reason, index) => (
          <li key={index} className="leading-relaxed">{reason}</li>
        ))}
      </ul>
      <p className="text-gray-700 mb-6 leading-relaxed">
        Whether you work with this type of content regularly or need a quick solution for a one-time task, this tool provides immediate results without requiring software installation, account creation, or payment.
      </p>
    </div>
  );
}
