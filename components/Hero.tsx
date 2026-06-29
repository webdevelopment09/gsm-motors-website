import { ArrowDownIcon, PhoneIcon } from "@heroicons/react/24/outline";

export default function Hero() {
  const headlineClassName = "mt-5 max-w-4xl break-words text-[clamp(1.55rem,7.6vw,4.15rem)] font-black leading-[1.1] tracking-[-.035em] sm:mt-6 sm:leading-[1.08] sm:tracking-[-.04em]";

  return <section id="მთავარი" className="relative flex min-h-[640px] items-center overflow-hidden pt-[72px] sm:min-h-[760px] sm:pt-20 lg:min-h-[92vh]">
    <div className="absolute inset-0 bg-[url('/images/gsm-hero.png')] bg-cover bg-[72%_center] sm:bg-center" />
    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/30" />
    <div className="absolute inset-x-3 bottom-4 top-24 border border-orange/20 sm:inset-x-7 sm:bottom-8 sm:top-28 lg:inset-x-10" />
    <div className="shell relative px-4 py-16 sm:px-10 sm:py-20 lg:px-20">
      <div className="max-w-4xl">
        <p className="eyebrow">ავტოსერვისი თბილისში</p>
        <h1 className={headlineClassName}>პროფესიონალური ავტოსერვისი <span className="text-orange-light">მსუბუქი და კომერციული</span> ავტომობილებისთვის</h1>
        <p className="mt-5 max-w-2xl break-words text-[12.5px] font-semibold leading-6 text-slate-300 sm:mt-6 sm:text-sm sm:leading-7">დიაგნოსტიკა <span className="text-orange">•</span> ავტოსერვისი <span className="text-orange">•</span> საბურავები <span className="text-orange">•</span> ავტონაწილები <span className="text-orange">•</span> ფლოტის მომსახურება</p>
        <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
          <a href="#დაჯავშნა" className="orange-button w-full sm:w-auto">სერვისის დაჯავშნა <ArrowDownIcon className="h-4 w-4" /></a>
          <a href="#კონტაქტი" className="dark-button w-full sm:w-auto">დაგვიკავშირდით</a>
          <a href="tel:0322192221" className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-xs font-bold text-slate-400 transition hover:text-orange sm:w-auto"><PhoneIcon className="h-4 w-4" />0322 19 22 21</a>
        </div>
      </div>
    </div>
    <div className="absolute bottom-0 right-0 hidden border-l border-t border-white/10 bg-navy/80 px-8 py-5 backdrop-blur md:block"><p className="text-[10px] font-bold tracking-widest text-orange">მისამართი</p><p className="mt-2 text-xs text-slate-300">თვალჭრელიძის მე-4 შესახვევი, № 5-7</p></div>
  </section>;
}
