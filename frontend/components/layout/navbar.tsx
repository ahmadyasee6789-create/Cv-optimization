"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import LoginModal from "@/app/(auth)/components/loginForm";
import SignupModal from "@/app/(auth)/components/signupForm";

// Nav config, per role — this is the only place role logic lives
const NAV_LINKS = {
  guest: [
    { href: "/", label: "Home" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#features", label: "Features" },
    { href: "/templates", label: "Templates" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/jobs", label: "Jobs" },
  ],
  candidate:[
    { href: "/candidate/dashboard", label: "Candidate Panel" },
  ],
 
  recruiter: [
    { href: "/recruiter/dashboard", label: "Recruiter Panel" },
  ],
};

const DROPDOWN_LINKS = {
  candidate: [
    { href: "/profile", label: "Profile" },
    { href: "/settings", label: "Settings" },
  ],
  recruiter: [
    { href: "/recruiter/dashboard", label: "My postings" },
    { href: "/settings", label: "Settings" },
  ],
};

const CTA = {
  candidate: { href: "/analyze", label: "Get Started" },
  recruiter: { href: "/recruiter/jobs", label: "Post a job" },
};

const Navbar = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const { user, accountType, logout } = useAuth();

  const firstName = user?.name?.split(" ")[0] || "User";
  const initials = firstName.charAt(0).toUpperCase();
const role = accountType;

  const handleLogout = () => {
    logout();
    setOpen(false);
    router.push("/");
  };

  return (
    <>
     <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
  <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

    {/* Logo */}
    <Link href="/" className="text-xl font-bold text-[#0288d1]">
      CV Optimizer
    </Link>

    {/* Desktop Navigation */}
    <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600">
      {NAV_LINKS.guest.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="hover:text-[#0288d1] transition"
        >
          {link.label}
        </Link>
      ))}

      {user &&
        role &&
        NAV_LINKS[role].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-[#0288d1] transition"
          >
            {link.label}
          </Link>
        ))}
    </div>

    {/* Right side */}
    <div className="flex items-center gap-3">

      {/* Desktop auth */}
      <div className="hidden md:flex items-center gap-3">
        {!user ? (
          <button
            onClick={() => setSignupOpen(true)}
            className="rounded-lg bg-[#0288d1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0277bd] transition"
          >
            Get Started
          </button>
        ) : (
          <>
            {/* Your existing profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-50 transition"
              >
                <div className="w-9 h-9 rounded-full bg-[#0288d1] text-white flex items-center justify-center font-semibold text-sm">
                  {initials}
                </div>

                <span className="hidden sm:block text-sm font-medium text-gray-700">
                  {firstName}
                </span>

                <svg
                  className={`w-4 h-4 text-gray-500 transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-gray-100 bg-white shadow-lg py-2">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-800">
                      {user?.name || firstName}
                    </p>

                    <p className="text-xs text-gray-500 truncate">
                      {user?.email}
                    </p>
                  </div>

                  {role && (
                    <>
                      {DROPDOWN_LINKS[role].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0288d1]"
                        >
                          {link.label}
                        </Link>
                      ))}

                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                        >
                          Logout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {role && (
              <Link
                href={CTA[role].href}
                className="rounded-lg bg-[#0288d1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0277bd] transition"
              >
                {CTA[role].label}
              </Link>
            )}
          </>
        )}
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
        aria-label="Toggle menu"
      >
        {mobileOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  {mobileOpen && (
    <div className="md:hidden border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 space-y-1">

        {/* Guest links */}
        {NAV_LINKS.guest.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#0288d1]"
          >
            {link.label}
          </Link>
        ))}

        {/* Role links */}
        {user &&
          role &&
          NAV_LINKS[role].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#0288d1]"
            >
              {link.label}
            </Link>
          ))}

        {/* Mobile auth */}
        <div className="pt-3 border-t border-gray-100">

          {!user ? (
            <button
              onClick={() => {
                setMobileOpen(false);
                setSignupOpen(true);
              }}
              className="w-full rounded-lg bg-[#0288d1] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0277bd]"
            >
              Get Started
            </button>
          ) : (
            <>
              {/* User information */}
              <div className="flex items-center gap-3 px-3 py-3">
                <div className="w-9 h-9 rounded-full bg-[#0288d1] text-white flex items-center justify-center font-semibold text-sm">
                  {initials}
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {user.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Profile links */}
              {role &&
                DROPDOWN_LINKS[role].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                  >
                    {link.label}
                  </Link>
                ))}

              {/* CTA */}
              {role && (
                <Link
                  href={CTA[role].href}
                  onClick={() => setMobileOpen(false)}
                  className="block mt-2 text-center rounded-lg bg-[#0288d1] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0277bd]"
                >
                  {CTA[role].label}
                </Link>
              )}

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-3 mt-1 rounded-lg text-sm text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )}
</nav>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToSignup={() => { setLoginOpen(false); setSignupOpen(true); }}
      />
      <SignupModal
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        onSwitchToLogin={() => { setSignupOpen(false); setLoginOpen(true); }}
      />
    </>
  );
};

export default Navbar;