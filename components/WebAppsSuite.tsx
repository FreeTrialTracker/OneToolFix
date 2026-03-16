import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

interface WebApp {
  category: string;
  name: string;
  url: string;
  logo: string;
  description: string;
}

const webApps: WebApp[] = [
  {
    category: 'IMMIGRATION & TRAVEL',
    name: 'VisaInfoGuide.com',
    url: 'https://visainfoguide.com',
    logo: '/VisaInfoGuide.com.png',
    description: 'Visit VisaInfoGuide.com, your trusted companion for navigating the world\'s visa landscape. Whether you\'re planning a short holiday, relocating abroad, or pursuing international opportunities, we cut through the red tape so you don\'t have to. Get clear, up-to-date guidance on visa requirements, application processes, and entry rules for countries worldwide. Travel smarter. Move with confidence.'
  },
  {
    category: 'IMMIGRATION RESOURCES',
    name: 'ImmigrationInfoGuide.com',
    url: 'https://immigrationinfoguide.com',
    logo: '/ImmigrationInfoGuide.com.png',
    description: 'Visit ImmigrationInfoGuide.com, your go-to resource for understanding the immigration journey from start to finish. Moving to a new country is one of life\'s biggest decisions, and we\'re here to make the process less overwhelming. Explore guides on residency permits, citizenship pathways, family reunification, work authorizations, and more. Reliable information, plain language, real answers, because your future deserves the best possible start'
  },
  {
    category: 'GAMES & BRAIN TRAINING',
    name: 'WordRingPuzzle.com',
    url: 'https://wordringpuzzle.com',
    logo: '/WordRingPuzzle.com.png',
    description: 'Visit WordRingPuzzle.com and challenge yourself with one of the most addictive word games around! Form words, crack rings, and race against the clock in puzzles designed to stretch your vocabulary and sharpen your mind. Whether you\'re a casual player looking for a quick brain boost or a word wizard chasing a perfect score, there\'s always a new challenge waiting for you. How far can your wordpower take you?'
  },
  {
    category: 'IMMIGRATION & TRAVEL',
    name: 'HotelInAirport.com',
    url: 'https://hotelinairport.com',
    logo: '/HOTELINAIRPORT_LOGO.png',
    description: 'Visit HotelInAirport.com, your go-to resource for finding hotels inside airports, connected to terminals, and near major airports around the world. Long layover, red-eye flight, missed connection, or early check-in, we make it easier to find the most convenient place to rest fast. Explore practical stay options, compare airport access, and plan smoother travel with confidence.'
  }
];

export default function WebAppsSuite() {
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Explore Our Suite of Web Applications
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our family of specialized platforms designed to solve real problems
            and make your digital life easier
          </p>
        </div>

        <div className="max-w-7xl mx-auto mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {webApps.map((app) => (
              <div
                key={app.name}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:border-gray-300"
              >
                <div className="flex items-start mb-5">
                  <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center mr-5 flex-shrink-0 border border-gray-100">
                    <Image
                      src={app.logo}
                      alt={`${app.name} logo`}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-orange tracking-wide mb-1.5">
                      {app.category}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {app.name}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  {app.description}
                </p>

                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-brand-orange font-semibold hover:text-brand-orange-hover transition-colors group"
                >
                  Visit {app.name}
                  <ExternalLink className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
