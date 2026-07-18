import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-lg font-bold text-gray-900">The Builder House</p>
            <p className="text-sm text-gray-500 mt-1">Live. Work. Build.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <Link href="/about" className="hover:text-gray-900 transition-colors">
              About
            </Link>
            <Link href="/features" className="hover:text-gray-900 transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="hover:text-gray-900 transition-colors">
              Pricing
            </Link>
            <Link href="/vision" className="hover:text-gray-900 transition-colors">
              Vision
            </Link>
            <Link href="/waitlist" className="hover:text-gray-900 transition-colors">
              Join Waitlist
            </Link>
          </div>
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} The Builder House. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
