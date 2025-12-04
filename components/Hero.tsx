import { getHeroData } from '@/lib/db';

export default async function Hero() {
  const heroData = await getHeroData();

  return (
    <section className="relative bg-emerald-50/50 pt-32 pb-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] right-[0%] w-[40%] h-[40%] bg-teal-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full text-xs font-medium text-emerald-800 mb-6 shadow-sm border border-emerald-100">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            v3.1 released. <span className="underline cursor-pointer">Learn more</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-emerald-950 mb-6 max-w-4xl mx-auto leading-tight">
          {heroData?.title}
        </h1>
        
        <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
          {heroData?.subtitle}
        </p>

        <button className="bg-emerald-900 text-white px-8 py-3 rounded-md hover:bg-emerald-950 transition-all shadow-lg hover:shadow-xl font-medium text-lg">
          {heroData?.cta}
        </button>

        <div className="mt-16 relative mx-auto max-w-5xl">
                                    <img src="vector804.png" alt="" />
        </div>
      </div>
    </section>
  );
}
