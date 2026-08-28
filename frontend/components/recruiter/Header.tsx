"use client";

interface HeaderProps {
  title: string;
  subtitle?: string;
  user?: {
    name?: string;
    role?: string;
  };
}

export default function Header({
  title,
  subtitle,
  user,
}: HeaderProps) {
  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  return (
    <header className="   flex h-20 items-center justify-between border-b border-gray-100 bg-white/95 px-8 backdrop-blur">
      {/* Left */}
      <div>
        <h1 className="text-[23px] font-semibold tracking-tight text-gray-900">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-1 text-sm text-gray-400">
            {subtitle}
          </p>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* User */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">
              {user?.name || "User"}
            </p>

            <p className="text-xs text-gray-400">
              {user?.role || "Recruiter"}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0288d1] text-sm font-semibold text-white shadow-sm">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}