import Link from "next/link";

const links = [
  { href: "#rooms", label: "空き教室" },
  { href: "#crowd", label: "混雑確認" },
  { href: "#jobs", label: "バイト求人" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#990033]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6">
        <Link
          href="#top"
          className="text-base font-bold tracking-tight text-[#990033] sm:text-lg"
        >
          早稲田大学お助けくん
        </Link>
        <nav aria-label="メイン">
          <ul className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full border border-[#990033]/20 bg-[#fff5f7] px-3 py-1.5 text-sm font-bold text-[#990033] transition hover:bg-[#990033] hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
