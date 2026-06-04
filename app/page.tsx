"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Gem,
  Mail,
  Network,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";

const strengths = [
  {
    href: "/services/strategy",
    icon: Network,
    title: "経営戦略",
    body: "市場、顧客、組織の状況を丁寧に読み解き、持続的に伸びる事業構造を設計します。",
  },
  {
    href: "/services/execution",
    icon: ShieldCheck,
    title: "実行品質",
    body: "意思決定から運用までの流れを整え、上質な顧客体験と安定した成果を両立します。",
  },
  {
    href: "/services/brand",
    icon: Gem,
    title: "ブランド価値",
    body: "企業の思想や強みを磨き、選ばれ続けるための表現と体験へ落とし込みます。",
  },
];

const profile = [
  ["会社名", "NOVA STRIDE株式会社"],
  ["所在地", "東京都港区南青山 1-2-3"],
  ["設立", "2014年4月"],
  ["代表", "佐藤 蓮"],
  ["事業内容", "経営支援 / DX推進 / ブランド戦略"],
  ["資本金", "8,000万円"],
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
} as const;

export default function Home() {
  return (
    <main id="top" className="relative z-10 min-h-screen overflow-hidden">
      <Header />

      <section className="luxury-grid relative flex min-h-screen items-center px-5 pb-16 pt-32 sm:px-8">
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050505] to-transparent" />
        <motion.div
          aria-hidden
          animate={{ y: [0, -18, 0], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[7%] top-28 hidden h-64 w-px bg-gradient-to-b from-transparent via-[#d7bd7f]/70 to-transparent lg:block"
        />

        <div className="mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-7 inline-flex items-center gap-3 border border-[#d7bd7f]/30 bg-[#d7bd7f]/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#e7d6ac]">
              Executive Growth Partner
            </p>
            <h1 className="text-balance max-w-5xl font-serif text-5xl font-medium leading-[1.04] text-white sm:text-6xl lg:text-7xl">
              品格ある成長を、
              <span className="block text-[#e7d6ac]">企業の次なる標準へ。</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/64 sm:text-lg">
              NOVA
              STRIDEは、経営戦略・デジタル変革・ブランド価値向上を横断して支援する
              コンサルティングカンパニーです。構想の美しさと実行の確かさを両立します。
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#d7bd7f] px-8 py-4 text-sm font-bold text-black transition hover:bg-white"
              >
                お問い合わせ
                <ArrowRight size={18} />
              </a>
              <a
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 border border-white/16 px-8 py-4 text-sm font-bold text-white transition hover:border-[#d7bd7f]/55 hover:text-[#e7d6ac]"
              >
                導入事例を見る
                <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.95,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative min-h-[430px] overflow-hidden border border-[#d7bd7f]/22 bg-[#0d0d0c]/86 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.6)] backdrop-blur"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(215,189,127,.16),transparent_34%,rgba(255,255,255,.05))]" />
            <div className="relative flex h-full flex-col justify-between gap-10">
              <div className="flex items-start justify-between gap-8">
                <div>
                  <p className="text-sm tracking-[0.22em] text-[#e7d6ac]/70">
                    PERFORMANCE INDEX
                  </p>
                  <p className="mt-4 font-serif text-6xl font-medium text-white">
                    97.4
                  </p>
                </div>
                <div className="flex size-14 items-center justify-center border border-[#d7bd7f]/35 bg-black/30 text-[#e7d6ac]">
                  <Building2 size={24} />
                </div>
              </div>

              <div className="space-y-5">
                {[
                  "Strategic clarity",
                  "Operational excellence",
                  "Brand equity",
                ].map((label, index) => (
                  <div key={label}>
                    <div className="mb-2 flex items-center justify-between text-sm text-white/62">
                      <span>{label}</span>
                      <span className="text-[#e7d6ac]">{88 + index * 4}%</span>
                    </div>
                    <div className="h-px overflow-hidden bg-white/12">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${88 + index * 4}%` }}
                        transition={{
                          duration: 1.3,
                          delay: 0.45 + index * 0.14,
                        }}
                        className="h-full bg-[#d7bd7f]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 border border-white/10">
                {[
                  ["12+", "Years"],
                  ["180", "Projects"],
                  ["94%", "Retention"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="border-r border-white/10 p-4 last:border-r-0"
                  >
                    <p className="font-serif text-3xl font-medium text-white">
                      {value}
                    </p>
                    <p className="mt-1 text-xs text-white/42">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-white/10 bg-[#050505] px-5 py-28 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...fadeUp}
            className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]"
          >
            <div>
              <p className="text-sm font-semibold tracking-[0.32em] text-[#e7d6ac]">
                ABOUT
              </p>
              <h2 className="mt-5 font-serif text-4xl font-medium text-white sm:text-5xl">
                会社概要
              </h2>
            </div>
            <p className="max-w-3xl leading-8 text-white/64">
              私たちは、変化の速い市場で挑戦する企業のパートナーとして、
              戦略立案から実行支援、組織への定着までを一貫して支援します。
              短期的な成果だけでなく、企業らしさが長く価値になる状態をつくります。
            </p>
          </motion.div>

          <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3">
            {strengths.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.75, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="group flex h-full min-h-[280px] flex-col bg-[#0a0a09] p-8 transition hover:bg-[#11100e] focus:outline-none focus:ring-2 focus:ring-[#d7bd7f]/70"
                  >
                    <div className="mb-12 flex size-12 items-center justify-center border border-[#d7bd7f]/30 text-[#e7d6ac] transition group-hover:bg-[#d7bd7f] group-hover:text-black">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-5 leading-7 text-white/58">{item.body}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-9 text-sm font-semibold text-[#e7d6ac]">
                      詳しく見る
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            {...fadeUp}
            className="mt-16 border-y border-[#d7bd7f]/20 py-12"
          >
            <dl className="grid gap-x-10 gap-y-0 md:grid-cols-2">
              {profile.map(([term, desc]) => (
                <div
                  key={term}
                  className="grid grid-cols-[7rem_1fr] border-b border-white/10 py-5 text-sm"
                >
                  <dt className="text-white/38">{term}</dt>
                  <dd className="font-medium text-white/88">{desc}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="bg-[#090909] px-5 py-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold tracking-[0.32em] text-[#e7d6ac]">
              CONTACT
            </p>
            <h2 className="mt-5 font-serif text-4xl font-medium text-white sm:text-5xl">
              お問い合わせ
            </h2>
            <p className="mt-7 max-w-xl leading-8 text-white/62">
              新規事業、デジタル施策、組織変革など、まずは現在の課題をお聞かせください。
              担当者より2営業日以内にご連絡します。
            </p>
            <div className="mt-10 flex items-center gap-4 text-white/70">
              <span className="flex size-11 items-center justify-center border border-[#d7bd7f]/28 text-[#e7d6ac]">
                <Mail size={19} />
              </span>
              hello@novastride.example
            </div>
          </motion.div>

          <motion.form
            {...fadeUp}
            className="border border-white/10 bg-[#050505] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.45)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm text-white/62">
                お名前
                <input
                  className="h-13 border border-white/10 bg-white/[0.035] px-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#d7bd7f]"
                  placeholder="山田 太郎"
                />
              </label>
              <label className="grid gap-2 text-sm text-white/62">
                会社名
                <input
                  className="h-13 border border-white/10 bg-white/[0.035] px-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#d7bd7f]"
                  placeholder="株式会社サンプル"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm text-white/62">
              メールアドレス
              <input
                type="email"
                className="h-13 border border-white/10 bg-white/[0.035] px-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#d7bd7f]"
                placeholder="you@example.com"
              />
            </label>
            <label className="mt-5 grid gap-2 text-sm text-white/62">
              ご相談内容
              <textarea
                rows={5}
                className="resize-none border border-white/10 bg-white/[0.035] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-[#d7bd7f]"
                placeholder="ご相談の概要をご記入ください"
              />
            </label>
            <button
              type="button"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#d7bd7f] px-8 py-4 text-sm font-bold text-black transition hover:bg-white sm:w-auto"
            >
              送信する
              <CheckCircle2 size={18} />
            </button>
          </motion.form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050505] px-5 py-9 text-center text-xs tracking-[0.22em] text-white/38 sm:px-8">
        © 2026 NOVA STRIDE Inc.
      </footer>
    </main>
  );
}
