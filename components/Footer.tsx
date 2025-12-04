import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white py-12 border-t border-gray-100 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
                 <Link href="/" className="flex items-center gap-2 mb-4">
                    <div className="bg-emerald-800 text-white p-2 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-aperture"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/></svg>
                    </div>
                    <span className="text-lg font-bold text-emerald-900">Logoipsum</span>
                </Link>
                <div className="flex gap-4 mt-4">
                    {/* Social Icons placeholders */}
                    <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
                    <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
                    <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
                </div>
            </div>
            
            <div>
                <h4 className="font-bold text-gray-900 mb-4">Product</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                    <li><Link href="#">Features</Link></li>
                    <li><Link href="#">Pricing</Link></li>
                    <li><Link href="#">Case Studies</Link></li>
                    <li><Link href="#">Reviews</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-gray-900 mb-4">Company</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                    <li><Link href="#">About</Link></li>
                    <li><Link href="#">Careers</Link></li>
                    <li><Link href="#">News</Link></li>
                    <li><Link href="#">Contact</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-gray-900 mb-4">Resources</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                    <li><Link href="#">Blog</Link></li>
                    <li><Link href="#">Newsletter</Link></li>
                    <li><Link href="#">Events</Link></li>
                    <li><Link href="#">Help Center</Link></li>
                </ul>
            </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© 2024 Logoipsum. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <Link href="#">Terms</Link>
                <Link href="#">Privacy</Link>
                <Link href="#">Cookies</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
