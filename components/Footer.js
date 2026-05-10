export function Footer() {
  return (
    <footer className="border-t border-[#990033]/10 bg-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-5 py-8 text-center sm:px-6">
        <p className="text-sm font-bold text-neutral-600">
          © {new Date().getFullYear()} 早稲田大学お助けくん
        </p>
        <p className="text-xs text-neutral-500">
          <a href="#contact" className="underline decoration-[#990033]/40 underline-offset-2 hover:text-[#990033]">
            お問い合わせ
          </a>
        </p>
      </div>
    </footer>
  );
}
