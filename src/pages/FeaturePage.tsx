import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { type FeaturePageData } from '../data/featurePages';
import { TiltCard } from '../components/ui/TiltCard';

interface FeaturePageProps {
  data: FeaturePageData;
}

export function FeaturePage({ data }: FeaturePageProps) {
  return (
    <div className="bg-white text-black">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#525252] hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to overview</span>
          </Link>

          <span
            className={`inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider px-3 py-1 rounded-full ${
              data.isKoboConnected
                ? 'bg-[#55DB9C] text-black font-bold'
                : 'border border-[#E5E5E5] bg-[#F5F5F5] text-black'
            }`}
          >
            {data.tag}
          </span>
        </div>

        <div className="max-w-4xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-normal tracking-[-0.015em] leading-[1.08] text-black">
            {data.headline}
          </h1>
          <p className="text-lg md:text-xl text-[#525252] leading-relaxed max-w-3xl">
            {data.subhead}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <Link
              to={data.primaryCta.to.startsWith('#') ? `/${data.primaryCta.to}` : data.primaryCta.to}
              className="inline-flex items-center justify-center rounded-md bg-[#000000] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors"
            >
              {data.primaryCta.label}
            </Link>
            <Link
              to={data.secondaryCta.to.startsWith('#') ? `/${data.secondaryCta.to}` : data.secondaryCta.to}
              className="inline-flex items-center justify-center rounded-md border border-[#000000] px-5 py-2.5 text-sm font-medium text-black hover:bg-[#F5F5F5] transition-colors"
            >
              {data.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1: 3-Column Editorial Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-[#E5E5E5]">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
            {data.stepsSection.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.stepsSection.items.map((item, idx) => (
            <TiltCard
              key={item.title}
              maxTilt={4}
              className="border border-[#E5E5E5] hover:border-black rounded-xl p-8"
            >
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <span className="inline-block font-mono text-xs font-medium tracking-wider text-[#F59E0B]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-medium tracking-normal text-black">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#525252] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="h-px w-full bg-[#E5E5E5]" />
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Section 2: Split Editorial List */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-[#E5E5E5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
              {data.benefitsSection.title}
            </h2>
          </div>

          <div className="lg:col-span-8">
            {data.benefitsSection.items.map((item) => (
              <div
                key={item.title}
                className="border-b border-[#E5E5E5] last:border-b-0 py-6 first:pt-0"
              >
                <h3 className="text-xl font-medium tracking-normal text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm md:text-base text-[#525252] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
