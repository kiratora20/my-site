import { ContactForm } from "@/components/ContactForm";
import { CrowdCheckPanel } from "@/components/CrowdCheckPanel";
import { EmptyClassroomPanel } from "@/components/EmptyClassroomPanel";
import { JobListingsPanel } from "@/components/JobListingsPanel";
import { WorryFloatingButtons } from "@/components/WorryFloatingButtons";

const INTRO_BEFORE = [
  "やあ！初めまして！",
  "僕は早稲田大学お助けくん！",
  "突然だけどみんなはこんな悩みない？",
];

const INTRO_AFTER = [
  "そんな困った早稲田生をお助けするのがこの僕！",
  "早稲田大学お助けくんだよ！",
  "僕を使って楽しい大学生活を送ろう！",
];

function IntroBody() {
  return (
    <div className="mx-auto max-w-2xl text-center text-base leading-relaxed text-neutral-800 sm:text-lg">
      <div className="space-y-3">
        {INTRO_BEFORE.map((line, i) => (
          <p key={`b-${i}`} className="font-bold">
            {line}
          </p>
        ))}
      </div>

      <WorryFloatingButtons />

      <div className="space-y-3">
        {INTRO_AFTER.map((line, i) => (
          <p key={`a-${i}`} className="font-bold">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section
        id="top"
        className="relative flex min-h-[min(90vh,42rem)] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#990033] to-[#f6e5cc] px-6 pb-0 pt-16 text-center"
        aria-labelledby="hero-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-white"
          aria-hidden
        />
        <div className="relative z-10 flex max-w-3xl flex-col items-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-white/90 drop-shadow-sm">
            Waseda helper
          </p>
          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl font-bold tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl"
          >
            早稲田大学お助けくん
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base font-bold text-neutral-800 sm:text-lg">
            あなたのキャンパスライフ、ちょっと楽にするサイトだよ！
          </p>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-28 bg-white px-5 pb-16 pt-10 sm:px-6"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-[#990033] sm:text-3xl">
            このサイトについて
          </h2>
          <IntroBody />
        </div>
      </section>

      <section
        id="rooms"
        className="scroll-mt-28 border-t border-[#990033]/10 bg-[#fff5f7] px-5 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-[#990033] sm:text-3xl">
            空き教室
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-bold leading-relaxed text-neutral-700">
            4キャンパス・月〜土・1〜7限から選んで、マップと一覧で空き教室の目安をチェック（デモデータ）
          </p>
          <div className="mt-10">
            <EmptyClassroomPanel />
          </div>
        </div>
      </section>

      <section
        id="crowd"
        className="scroll-mt-28 bg-white px-5 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-[#990033] sm:text-3xl">
            混雑確認
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-bold leading-relaxed text-neutral-700">
            各キャンパスの食堂・生協・カフェテリアを5段階で表示（デモデータ）
          </p>
          <div className="mt-10">
            <CrowdCheckPanel />
          </div>
        </div>
      </section>

      <section
        id="jobs"
        className="scroll-mt-28 bg-[#fff5f7] px-5 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-[#990033] sm:text-3xl">
            バイト求人
          </h2>
          <div className="mt-10">
            <JobListingsPanel />
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-28 border-t border-[#990033]/10 bg-gradient-to-b from-white to-[#fff5f7] px-5 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-[#990033] sm:text-3xl">
            お問い合わせ
          </h2>
          <p className="mb-8 text-center text-sm font-bold text-neutral-600">
            ほしい機能や改善してほしいことを教えてね！
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
