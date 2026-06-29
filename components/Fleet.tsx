import { CheckIcon } from "@heroicons/react/24/solid";
import { BuildingOffice2Icon, ChartBarIcon, TruckIcon } from "@heroicons/react/24/outline";

const benefits = ["პრიორიტეტული მომსახურება", "კორპორატიული პირობები", "რეგულარული ტექნიკური კონტროლი", "სწრაფი დიაგნოსტიკა", "მომსახურების ისტორიის მართვა", "პერსონალური მენეჯერი"];
const clients = ["დისტრიბუციის კომპანიები", "ლოგისტიკური კომპანიები", "სამშენებლო კომპანიები", "სამედიცინო ტრანსპორტი", "საკურიერო კომპანიები", "მიკროავტობუსების პარკები"];

export default function Fleet() {
  return <section id="ფლოტი" className="section-pad relative overflow-hidden bg-ink">
    <div className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-orange/5 blur-[150px]" />
    <div className="shell relative grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
      <div><p className="eyebrow">კორპორატიული მიმართულება</p><h2 className="title">ფლოტის მომსახურება ბიზნესებისთვის</h2><p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">GSM MOTORS ეხმარება კომპანიებს ავტომობილების გამართულად მუშაობაში, სერვისის პროცესის კონტროლსა და შეფერხების დროის შემცირებაში.</p>
        <div className="mt-8 grid gap-3 sm:mt-9 sm:grid-cols-2">{benefits.map((benefit) => <div key={benefit} className="flex min-h-14 min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-navy/70 px-4 py-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange text-white"><CheckIcon className="h-4 w-4" /></span><span className="min-w-0 break-words text-sm text-slate-300">{benefit}</span></div>)}</div>
        <a href="#დაჯავშნა" className="orange-button mt-8 w-full sm:w-auto">კორპორატიული შეთავაზების მიღება</a>
      </div>
      <aside className="min-w-0 rounded-3xl border border-orange/25 bg-gradient-to-br from-panel to-navy p-5 shadow-orange sm:p-9">
        <div className="flex min-w-0 items-center gap-4 border-b border-white/10 pb-6"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange"><BuildingOffice2Icon className="h-7 w-7" /></span><div className="min-w-0"><p className="break-words text-lg font-bold">ვის ვემსახურებით</p><p className="mt-1 break-words text-xs text-slate-500">ბიზნესის სხვადასხვა მიმართულება</p></div></div>
        <div className="mt-6 space-y-3">{clients.map((client, i) => <div key={client} className="flex min-w-0 items-center justify-between gap-3 rounded-xl bg-black/20 px-4 py-3.5"><span className="min-w-0 break-words text-sm text-slate-300">{client}</span><span className="shrink-0 text-[10px] font-bold text-orange">0{i + 1}</span></div>)}</div>
        <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"><ChartBarIcon className="h-6 w-6 text-orange" /><p className="text-xs leading-5 text-slate-400">ნაკლები შეფერხება — მეტი კონტროლი და პროგნოზირებადი ხარჯები.</p></div>
      </aside>
    </div>
  </section>;
}
