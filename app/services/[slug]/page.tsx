import Header from "@/components/Header";
import { ArrowLeft, ArrowRight, Gem, Network, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const servicePages = {
  strategy: {
    label: "Strategy",
    title: "経営戦略",
    icon: Network,
    lead: "変化の速い市場環境の中で、企業が進むべき方向を明確にし、持続的な成長につながる意思決定を支援します。",
    description:
      "市場調査、顧客理解、競合分析、収益モデル設計を横断し、経営層と現場が同じ視点で動ける戦略へ落とし込みます。単なる計画書ではなく、組織が実行できる優先順位とロードマップまで具体化します。",
  },
  execution: {
    label: "Execution",
    title: "実行品質",
    icon: ShieldCheck,
    lead: "戦略を成果へ変えるために、プロジェクト推進、業務設計、運用改善を一体で整えます。",
    description:
      "意思決定のスピード、役割分担、KPI、運用フローを丁寧に設計し、品質を保ちながら前進できる体制をつくります。上質な顧客体験と安定した事業成果を両立するため、実行段階の細部まで伴走します。",
  },
  brand: {
    label: "Brand",
    title: "ブランド価値",
    icon: Gem,
    lead: "企業の思想や強みを磨き、顧客から選ばれ続けるためのブランド体験を設計します。",
    description:
      "言葉、ビジュアル、サービス体験、コミュニケーションの一貫性を整え、企業らしさが伝わる状態をつくります。短期的な印象づくりではなく、信頼と憧れが積み重なるブランド資産の形成を支援します。",
  },
} as const;

type ServiceSlug = keyof typeof servicePages;

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicePages[slug as ServiceSlug];

  if (!service) {
    return {
      title: "Service | NOVA STRIDE",
    };
  }

  return {
    title: `${service.title} | NOVA STRIDE`,
    description: service.lead,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicePages[slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <main className="luxury-grid relative z-10 min-h-screen overflow-hidden px-5 pb-8 pt-28 sm:px-8">
      <Header />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col">
        <section className="flex flex-1 items-center py-12 sm:py-16">
          <div className="grid w-full gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <aside className="border border-[#d7bd7f]/22 bg-[#0d0d0c]/84 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:p-8">
              <div className="flex size-14 items-center justify-center border border-[#d7bd7f]/35 text-[#e7d6ac]">
                <Icon size={25} />
              </div>
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.34em] text-[#e7d6ac]/75">
                {service.label}
              </p>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
                {service.title}
              </h1>
            </aside>

            <article className="border-y border-white/10 py-8 sm:py-10">
              <p className="text-xl leading-9 text-white sm:text-2xl sm:leading-10">
                {service.lead}
              </p>
              <p className="mt-8 max-w-3xl leading-8 text-white/62">
                {service.description}
              </p>

              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#about"
                  className="inline-flex items-center justify-center gap-2 border border-white/16 px-7 py-4 text-sm font-bold text-white transition hover:border-[#d7bd7f]/55 hover:text-[#e7d6ac]"
                >
                  <ArrowLeft size={17} />
                  会社概要へ戻る
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#d7bd7f] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
                >
                  お問い合わせ
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
