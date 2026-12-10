/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useState} from 'react';
import {ArrowUpLeft, CheckCircle2} from 'lucide-react';

const SERVICES = [
  {
    num: '۰۱',
    title: 'طراحی صفحه معرفی ساده',
    desc: 'صفحات تک‌صفحه‌ای سبک و سریع برای معرفی ایده، محصول یا نمونه کار بدون شلوغی اضافه.',
  },
  {
    num: '۰۲',
    title: 'تایپوگرافی و نظم فارسی',
    desc: 'چیدمان استاندارد راست‌به‌چپ با خوانایی بالا در موبایل و نمایشگرهای عریض دسکتاپ.',
  },
  {
    num: '۰۳',
    title: 'هویت رنگی متمایز',
    desc: 'استفاده حساب‌شده از رنگ نارنجی در کنار فضای سفید برای هدایت دقیق نگاه مخاطب.',
  },
];

export default function App() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('لطفاً هر سه بخش را تکمیل کنید.');
      return;
    }
    setError('');
    setSent(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setMessage('');
    setSent(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18181B]">
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-xl font-extrabold tracking-tight text-[#EA580C] whitespace-nowrap shrink-0"
          >
            نارنج
          </a>

          <nav
            aria-label="منوی اصلی"
            className="hidden sm:flex items-center gap-8 text-sm font-medium text-[#52525B]"
          >
            <a
              href="#about"
              className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0"
            >
              درباره
            </a>
            <a
              href="#services"
              className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0"
            >
              خدمات
            </a>
            <a
              href="#contact"
              className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0"
            >
              تماس
            </a>
          </nav>

          <a
            href="#contact"
            className="px-4 py-2 text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            ارسال پیام
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Simple Orange Hero */}
        <section id="about" className="max-w-[1120px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#EA580C]">
                ساده · سریع · روشن
              </p>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#18181B] leading-[1.24] text-balance">
                یک سایت نارنجی، خیلی ساده و بدون حاشیه.
              </h1>

              <p className="text-base sm:text-lg text-[#52525B] leading-[1.8] max-w-xl">
                گاهی بهترین طراحی همان چیزی است که اضافات را کنار می‌گذارد: رنگ گرم نارنجی، متن خوانا، فضای تنفس کافی و یک مسیر روشن برای ارتباط.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                >
                  <span>شروع گفتگو</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </a>

                <a
                  href="#services"
                  className="px-5 py-3 text-sm font-medium text-[#18181B] bg-[#FFF7ED] hover:bg-[#FFEDD5] border border-[#FED7AA] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  دیدن بخش‌ها
                </a>
              </div>
            </div>

            {/* Clean Orange Visual Block */}
            <div className="lg:col-span-5">
              <div className="w-full h-64 sm:h-80 lg:h-full min-h-[280px] rounded-2xl bg-[#F97316] p-8 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between text-xs font-medium text-white/90">
                  <span>پالت اصلی</span>
                  <span className="font-mono" dir="ltr">
                    #F97316
                  </span>
                </div>

                {/* Minimal Geometric Orange Sun/Circle Motif */}
                <div className="my-auto flex items-center justify-center">
                  <svg
                    viewBox="0 0 160 160"
                    className="w-36 h-36"
                    aria-hidden="true"
                  >
                    <circle cx="80" cy="80" r="64" fill="#FB923C" />
                    <circle cx="80" cy="80" r="40" fill="#FFFFFF" />
                    <circle cx="80" cy="80" r="18" fill="#EA580C" />
                  </svg>
                </div>

                <div className="text-sm font-semibold">
                  ساختار تمیز با تمرکز بر سادگی
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple Services Strip */}
        <section
          id="services"
          className="border-y border-[#E4E4E7] bg-[#FFF7ED]/50 py-14 sm:py-20"
        >
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
            <div className="mb-10 space-y-1.5">
              <p className="text-xs font-semibold text-[#EA580C]">ساختار</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B]">
                سه اصل در این طراحی
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((item) => (
                <div
                  key={item.num}
                  className="bg-white border border-[#E4E4E7] rounded-2xl p-6 space-y-3"
                >
                  <div className="text-sm font-bold text-[#F97316] tabular-nums">
                    {item.num}
                  </div>
                  <h3 className="text-lg font-bold text-[#18181B]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Contact Form */}
        <section id="contact" className="max-w-[1120px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-xl mx-auto bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8">
            <div className="space-y-1.5 mb-6">
              <p className="text-xs font-semibold text-[#EA580C]">تماس مستقیم</p>
              <h2 className="text-2xl font-bold text-[#18181B]">ارسال پیام</h2>
              <p className="text-sm text-[#52525B]">
                فرم زیر را پر کنید تا پیام شما ثبت شود.
              </p>
            </div>

            {sent ? (
              <div className="py-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#EA580C] font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>پیام شما با موفقیت ثبت شد</span>
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  ممنون {name} عزیز. پیام شما برای پیگیری ثبت گردید.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-lg transition-colors cursor-pointer"
                >
                  ارسال پیام جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-xs font-medium text-[#C2410C]">
                    {error}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="simple-name" className="block text-xs font-semibold text-[#18181B]">
                    نام شما
                  </label>
                  <input
                    id="simple-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: سارا رضایی"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#F97316]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="simple-contact" className="block text-xs font-semibold text-[#18181B]">
                    ایمیل یا شماره تماس
                  </label>
                  <input
                    id="simple-contact"
                    type="text"
                    dir="ltr"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg text-left focus:outline-none focus:border-[#F97316]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="simple-message" className="block text-xs font-semibold text-[#18181B]">
                    متن پیام
                  </label>
                  <textarea
                    id="simple-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="پیام خود را بنویسید..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#F97316]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                >
                  ارسال پیام
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#E4E4E7] py-6">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#71717A]">
          <span>© ۱۴۰۵ نارنج · طراحی ساده و خوانا</span>
          <div className="flex items-center gap-5">
            <a href="#about" className="hover:text-[#EA580C] transition-colors">
              درباره
            </a>
            <a href="#services" className="hover:text-[#EA580C] transition-colors">
              خدمات
            </a>
            <a href="#contact" className="hover:text-[#EA580C] transition-colors">
              تماس
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
