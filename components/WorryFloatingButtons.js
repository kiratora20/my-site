import Link from "next/link";

const ITEMS = [
  {
    href: "#rooms",
    label: "空き教室がどこかわからない…",
    animationClass: "animate-worry-float",
  },
  {
    href: "#crowd",
    label: "食堂ってどれくらい混んでるんだろう？",
    animationClass: "animate-worry-float-delayed",
  },
  {
    href: "#jobs",
    label: "いいバイト先がない！",
    animationClass: "animate-worry-float-slow",
  },
];

export function WorryFloatingButtons() {
  return (
    <div className="my-10 flex w-full max-w-2xl flex-col gap-8 sm:mx-auto">
      {ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`group relative rounded-[2rem] border-[3px] border-[#990033] bg-[#faf7f0] px-6 py-5 text-center text-base font-bold leading-snug text-[#990033] shadow-md transition duration-300 hover:bg-[#f3efe8] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#990033] sm:text-lg ${item.animationClass}`}
        >
          <span className="relative z-10">{item.label}</span>
        </Link>
      ))}
    </div>
  );
}
