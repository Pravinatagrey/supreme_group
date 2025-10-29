'use client';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <Image
            src="https://supreme-group.vercel.app/static/media/logo.68f5b8493efb88f7cd65756bf67a1f5b.svg" // put your logo inside public/logo.png
            alt="Supreme Group Logo"
            width={150}
            height={50}
          />
          
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center space-x-4">
        
        
        </div>
      </div>
    </header>
  );
}
