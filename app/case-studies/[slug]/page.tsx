import Link from "next/link";
import { ArrowLeft, ArrowRight, Briefcase, ChevronRight } from "lucide-react";
import { caseStudyMap } from "../caseData";
import Header from "@/components/Header";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return Array.from(caseStudyMap.keys()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const caseItem = caseStudyMap.get(slug);

  return {
    title: caseItem ? `${caseItem.title} | 導入事例` : "導入事例",
    description: caseItem
      ? `${caseItem.company}の導入事例詳細。課題、導入内容、成果を紹介します。`
      : "導入事例の詳細ページ。",
  };
}

export default async function CaseStudyDetail({ params }: Props) {
  const { slug } = await params;
  const item = caseStudyMap.get(slug);

  if (!item) {
    return (
      <main className="luxury-grid relative z-10 min-h-screen px-5 py-32 text-white sm:px-8">
        <Header />
        <div className="mx-auto max-w-3xl border border-white/10 bg-[#111111]/90 p-10 text-center">
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#e7d6ac]">
            事例が見つかりません
          </p>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-6 py-3 text-sm text-white transition hover:border-[#e7d6ac]/60"
          >
            <ArrowLeft size={16} /> 戻る
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="luxury-grid relative z-10 min-h-screen px-5 pb-24 pt-32 sm:px-8">
      <Header />
      <section className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-8 border border-[#d7bd7f]/22 bg-[#0d0d0c]/86 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur sm:p-10 lg:p-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#e7d6ac]">
                <Briefcase size={18} /> {item.industry}
              </p>
              <h1 className="max-w-3xl font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
                {item.title}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                {item.company}
                の導入事例。業務の可視化と自動化で、現場の負荷を軽減し、成果につながったストーリーをご紹介します。
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 border border-white/16 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#d7bd7f]/55 hover:text-[#e7d6ac]"
            >
              <ArrowLeft size={16} /> 戻る
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-7 bg-[#0a0a09] p-7 sm:p-8">
              <section className="space-y-3">
                <p className="text-sm uppercase tracking-[0.24em] text-[#e7d6ac]/80">
                  導入前の課題
                </p>
                <p className="text-base leading-8 text-white/75">
                  {item.challenge}
                </p>
              </section>
              <section className="space-y-3 border-t border-white/10 pt-7">
                <p className="text-sm uppercase tracking-[0.24em] text-[#e7d6ac]/80">
                  導入内容
                </p>
                <p className="text-base leading-8 text-white/75">
                  {item.solution}
                </p>
              </section>
            </div>
            <div className="space-y-7 bg-[#0f0f0e] p-7 text-white/80 sm:p-8">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[#e7d6ac]/80">
                  改善結果
                </p>
                <p className="mt-3 text-base leading-8 text-white">
                  {item.result}
                </p>
              </div>
              <div className="border border-[#d7bd7f]/20 bg-[#050505] p-5 text-sm leading-7 text-white/80">
                <p className="font-semibold text-white">数値成果</p>
                <p className="mt-3">{item.metrics}</p>
              </div>
            </div>
          </div>
        </div>

        <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8 border border-white/10 bg-[#0a0a09] p-7 text-white/80 shadow-[0_30px_80px_rgba(0,0,0,0.22)] sm:p-10">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-[#e7d6ac]">
                担当者コメント
              </p>
              <p className="text-lg leading-9 text-white/90">{item.comment}</p>
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-[#e7d6ac]">
                詳細
              </p>
              <p className="leading-8 text-white/70">{item.description}</p>
            </div>
          </div>

          <aside className="space-y-6 border border-white/10 bg-[#0d0d0c]/86 p-7 text-white/80 sm:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-[#e7d6ac]">
              次に読む
            </p>
            <Link
              href="/case-studies"
              className="inline-flex w-full items-center justify-between border border-white/10 bg-[#050505] px-6 py-5 text-sm text-white transition hover:border-[#e7d6ac]/40 hover:bg-[#111111]"
            >
              導入事例一覧に戻る
              <ChevronRight size={18} />
            </Link>
            <div className="border border-[#d7bd7f]/20 bg-[#050505] p-5 text-white/75">
              <p className="text-sm uppercase tracking-[0.3em] text-[#e7d6ac]/80">
                お問い合わせ
              </p>
              <p className="mt-4 text-sm leading-7 text-white/80">
                あなたの業務にも応用できる改善案を、実例を踏まえてご提案します。
              </p>
              <Link
                href="/#contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#d7bd7f] px-6 py-3 text-sm font-bold text-black transition hover:bg-white"
              >
                お問い合わせへ
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </section>
      </section>
    </main>
  );
}
