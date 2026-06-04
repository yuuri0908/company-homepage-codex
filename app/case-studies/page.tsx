import Link from "next/link";
import { ArrowRight, Briefcase, ChevronRight } from "lucide-react";
import { caseStudies } from "./caseData";
import Header from "@/components/Header";

export const metadata = {
  title: "導入事例 | NOVA STRIDE",
  description:
    "NOVA STRIDEの導入事例ページ。企業の課題、導入内容、成果をわかりやすく紹介します。",
};

export default function CaseStudiesPage() {
  return (
    <main className="luxury-grid relative z-10 min-h-screen px-5 pb-24 pt-32 sm:px-8">
      <Header />
      <section className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-8 border border-[#d7bd7f]/22 bg-[#0d0d0c]/86 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur sm:p-10 lg:p-12">
          <div className="space-y-4">
            <p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#e7d6ac]">
              <Briefcase size={18} /> 導入事例
            </p>
            <h1 className="max-w-3xl font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
              事例から見る、成果につながるDXと業務改善の実例。
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              3社の課題と導入内容を、シンプルに整理しました。業務負荷を減らし、現場を前に進めるための実践的な改善ストーリーです。
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#cases"
              className="inline-flex items-center justify-center gap-2 bg-[#d7bd7f] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
              事例一覧を見る
              <ArrowRight size={16} />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 border border-white/16 px-7 py-4 text-sm font-bold text-white transition hover:border-[#d7bd7f]/55 hover:text-[#e7d6ac]"
            >
              今すぐ相談する
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        <section
          id="cases"
          className="grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3"
        >
          {caseStudies.map((item) => (
            <Link
              key={item.slug}
              href={`/case-studies/${item.slug}`}
              className="group flex min-h-[520px] flex-col bg-[#0a0a09] p-8 transition hover:bg-[#11100e] focus:outline-none focus:ring-2 focus:ring-[#d7bd7f]/70"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#e7d6ac]/80">
                    {item.industry}
                  </p>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-white">
                    {item.title}
                  </h2>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#d7bd7f]/30 text-[#e7d6ac] transition group-hover:bg-[#d7bd7f] group-hover:text-black">
                  <ArrowRight size={18} />
                </div>
              </div>

              <div className="space-y-4 text-sm leading-7 text-white/70">
                <p>
                  <span className="font-semibold text-white">
                    導入前の課題：
                  </span>
                  {item.challenge}
                </p>
                <p>
                  <span className="font-semibold text-white">導入内容：</span>
                  {item.solution}
                </p>
                <p>
                  <span className="font-semibold text-white">改善結果：</span>
                  {item.result}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/70">
                <p>
                  <span className="font-semibold text-white">数値成果：</span>
                  {item.metrics}
                </p>
                <p>
                  <span className="font-semibold text-white">
                    担当者コメント：
                  </span>
                  {item.comment}
                </p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-[#e7d6ac]">
                詳細を見る
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </section>

        <section
          id="contact"
          className="mt-20 border border-[#d7bd7f]/20 bg-[#0d0d0c]/86 p-8 text-white/80 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur sm:p-12"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-[#e7d6ac]">
                次の一歩
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
                事例をもとに、あなたの課題も次の成果へ。
              </h2>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#d7bd7f] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
              お問い合わせへ進む
              <ArrowRight size={16} />
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/60">
            導入企業の実例を参考に、業務の見直しと戦略的なDX推進を支援します。お気軽にご相談ください。
          </p>
        </section>
      </section>
    </main>
  );
}
