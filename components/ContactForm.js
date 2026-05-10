"use client";

import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border-2 border-[#990033]/20 bg-white p-8 text-center shadow-sm">
        <p className="text-lg font-bold text-[#990033]">
          ありがとう！送信を受け付けたよ！
        </p>
        <p className="mt-2 text-sm text-neutral-600">
          （デモのため実際には送信されていません）
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg space-y-5 rounded-2xl border-2 border-[#990033]/15 bg-white p-8 shadow-sm"
    >
      <div>
        <label htmlFor="contact-name" className="mb-1 block text-sm font-bold text-neutral-800">
          お名前（任意）
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none ring-[#990033]/30 transition focus:border-[#990033] focus:ring-2"
          placeholder="やまだ たろう"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block text-sm font-bold text-neutral-800">
          メールアドレス（任意）
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none ring-[#990033]/30 transition focus:border-[#990033] focus:ring-2"
          placeholder="example@mail.waseda.jp"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-bold text-neutral-800">
          ご希望・ご意見 <span className="text-[#990033]">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none ring-[#990033]/30 transition focus:border-[#990033] focus:ring-2"
          placeholder="こんな機能がほしい、改善してほしいことなど"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-[#990033] py-3 text-base font-bold text-white shadow-md transition hover:bg-[#7a0029] active:scale-[0.99]"
      >
        送信する
      </button>
    </form>
  );
}
