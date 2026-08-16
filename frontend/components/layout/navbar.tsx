import Link from "next/link";

const Navbar = () => {
  return (
    <nav className=" sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold text-[#0288d1]"
        >
          CV Optimizer
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600">
          <Link
            href="/"
            className="hover:text-[#0288d1] transition"
          >
            Home
          </Link>

          <Link
            href="/#how-it-works"
            className="hover:text-[#0288d1] transition"
          >
            How It Works
          </Link>

          <Link
            href="/#features"
            className="hover:text-[#0288d1] transition"
          >
            Features
          </Link>
            <Link href="/templates"
            className="hover:text-[#0288d1] transition">
    Templates
  </Link>


          <Link
            href="/#pricing"
            className="hover:text-[#0288d1] transition"
          >
            Pricing
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:block text-sm font-medium text-gray-600 hover:text-[#0288d1]"
          >
            Login
          </Link>

          <Link
            href="/analyze"
            className="rounded-lg bg-[#0288d1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0277bd] transition"
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;