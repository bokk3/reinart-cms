import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-black">
            Reinart
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/projects" className="text-black hover:text-gray-600">
              Projects
            </Link>
            <Link href="/about" className="text-black hover:text-gray-600">
              About
            </Link>
            <Link href="/contact" className="text-black hover:text-gray-600">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}