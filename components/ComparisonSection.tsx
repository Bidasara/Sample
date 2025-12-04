import { getComparisonData } from '@/lib/db';

export default async function ComparisonSection() {
  const comparisonData = await getComparisonData();

  if (!comparisonData) return null;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Old Way vs New Way</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">See how we transform your workflow with our advanced tools.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Old Way */}
          <div className="bg-red-50/50 p-8 rounded-2xl border border-red-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{comparisonData.oldWay.title}</h3>
            </div>
            <ul className="space-y-4">
              {comparisonData.oldWay.items.map((item: string, index: number) => (
                <li key={index} className="flex items-start gap-3 text-gray-600">
                  <span className="mt-1 text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus-circle"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* New Way */}
          <div className="bg-emerald-50/50 p-8 rounded-2xl border border-emerald-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                RECOMMENDED
             </div>
            <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{comparisonData.newWay.title}</h3>
            </div>
            <ul className="space-y-4">
              {comparisonData.newWay.items.map((item: string, index: number) => (
                <li key={index} className="flex items-start gap-3 text-gray-700 font-medium">
                  <span className="mt-1 text-emerald-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
