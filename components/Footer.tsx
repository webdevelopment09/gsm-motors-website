import SocialLinks from "./SocialLinks";

const links = [["მთავარი", "#მთავარი"], ["სერვისები", "#სერვისები"], ["ფლოტი", "#ფლოტი"], ["ავტომობილები", "#ავტომობილები"], ["დაჯავშნა", "#დაჯავშნა"], ["კონტაქტი", "#კონტაქტი"]];

export default function Footer() {
  return <footer className="border-t border-white/10 bg-black px-4 pb-7 pt-12 sm:px-6 sm:pt-14 lg:px-10"><div className="shell grid min-w-0 gap-9 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-12 lg:grid-cols-3">
    <div className="min-w-0"><div className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange text-sm font-black italic">G</span><div className="min-w-0"><strong className="block break-words text-sm font-black tracking-[.13em]">GSM MOTORS</strong><small className="text-[9px] font-bold tracking-widest text-orange">ავტოსერვისი</small></div></div><p className="mt-5 max-w-xs break-words text-sm leading-6 text-slate-600">მსუბუქი, კომერციული და კორპორატიული ავტომობილების პროფესიონალური მომსახურება.</p></div>
    <nav className="min-w-0" aria-label="ქვედა ნავიგაცია"><p className="mb-2 text-[10px] font-black tracking-widest text-orange">ნავიგაცია</p>{links.map(([label, href]) => <a key={href} href={href} className="flex min-h-10 items-center break-words text-xs text-slate-500 hover:text-white">{label}</a>)}</nav>
    <div className="min-w-0"><p className="mb-2 text-[10px] font-black tracking-widest text-orange">დაგვიკავშირდით</p><a href="tel:0322192221" className="flex min-h-11 items-center break-words text-sm text-slate-300 hover:text-orange">0322 19 22 21</a><p className="mt-2 max-w-sm break-words text-xs leading-6 text-slate-500">თვალჭრელიძის მე-4 შესახვევი, № 5-7</p><SocialLinks className="mt-5" /></div>
  </div><div className="shell flex flex-col gap-3 border-t border-white/10 pt-6 text-[10px] text-slate-700 sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} GSM MOTORS. ყველა უფლება დაცულია.</p><p>თბილისი • საქართველო</p></div></footer>;
}
