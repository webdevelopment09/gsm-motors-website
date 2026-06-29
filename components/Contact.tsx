import { ClockIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import SocialLinks from "./SocialLinks";

const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2979.0364069875777!2d44.89928624998475!3d41.69814975211407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440d074f513ed5%3A0x205bb0fd5caa7447!2sGSM%20Service%20LLC!5e0!3m2!1ska!2sge!4v1781977277132!5m2!1ska!2sge";

export default function Contact() {
  return <section id="კონტაქტი" className="section-pad bg-ink"><div className="shell"><div className="grid min-w-0 gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-12">
    <div><p className="eyebrow">კონტაქტი</p><h2 className="title">მზად ვართ თქვენი ავტომობილისთვის</h2><p className="mt-5 max-w-md text-sm leading-7 text-slate-500">დაგვიკავშირდით სერვისის, დიაგნოსტიკის ან კორპორატიული ფლოტის მომსახურების შესახებ.</p>
      <div className="mt-8 space-y-3">
        <div className="flex min-w-0 items-start gap-4 rounded-xl border border-white/10 bg-navy p-4"><MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-orange" /><div className="min-w-0"><p className="text-[10px] font-bold text-slate-600">მისამართი</p><p className="mt-1 break-words text-sm leading-6 text-slate-300">თვალჭრელიძის მე-4 შესახვევი, № 5-7</p></div></div>
        <div className="flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-navy p-4"><PhoneIcon className="h-5 w-5 shrink-0 text-orange" /><div className="min-w-0"><p className="text-[10px] font-bold text-slate-600">ტელეფონი</p><a href="tel:0322192221" className="mt-1 block break-words text-sm text-slate-300 hover:text-orange">0322 19 22 21</a></div></div>
        <div className="flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-navy p-4"><ClockIcon className="h-5 w-5 shrink-0 text-orange" /><div className="min-w-0"><p className="text-[10px] font-bold text-slate-600">სამუშაო საათები</p><p className="mt-1 break-words text-sm text-slate-300">დასაზუსტებელია</p></div></div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3"><a href="tel:0322192221" className="orange-button w-full sm:w-auto">დარეკვა</a><SocialLinks /></div>
    </div>
    <div className="min-w-0 overflow-hidden rounded-3xl border border-orange/25 bg-panel p-1.5 shadow-orange"><iframe src={mapUrl} title="GSM MOTORS-ის მდებარეობა" width="100%" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[300px] w-full rounded-2xl grayscale-[10%] sm:h-[420px] lg:h-[500px]" /></div>
  </div></div></section>;
}
