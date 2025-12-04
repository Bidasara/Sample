import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import ComparisonSection from '@/components/ComparisonSection';
import { getServicesData, getFeaturesData } from '@/lib/db';

export default async function Home() {
  const services = await getServicesData();
  const features = await getFeaturesData();

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />
      
      <main>
        <Hero />

        {/* Popular Services Section */}
        <section className="py-20 bg-white" id="services">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Services</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Explore our wide range of professional services tailored for you.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {services?.map((service: any) => (
                        <ServiceCard 
                            key={service.id} 
                            title={service.title} 
                            description={service.description} 
                        />
                    ))}
                </div>
            </div>
        </section>

        <ComparisonSection />

        {/* Features Section */}
        <section className="py-20 bg-gray-50" id="features">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Everything you need to take your productivity to the next level.</p>
                </div>

                <div className="grid gap-12">
                    {features?.map((feature: any, index: number) => (
                        <div key={feature.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="flex-1">
                                <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-100">
                                    <div className="aspect-video bg-gray-100 rounded-lg w-full flex items-center justify-center text-gray-400">
                                        Image Placeholder
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed mb-6">{feature.description}</p>
                                <button className="text-emerald-700 font-semibold hover:text-emerald-800 flex items-center gap-2">
                                    Learn more 
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
