import { BoltIcon, CheckBadgeIcon, UserGroupIcon } from "@heroicons/react/24/outline";

const stats = [
  { value: "45+", label: "თანამშრომელი", icon: UserGroupIcon },
  { value: "60+", label: "კორპორატიული კლიენტი", icon: CheckBadgeIcon },
  { value: "N1", label: "მიზანი — სწრაფი და ხარისხიანი მომსახურება", icon: BoltIcon },
];

export default function About() {
  return <section className="section-pad relative overflow-hidden bg-ink">
    <div className="absolute left-0 top-1/2 h-80 w-80 bg-orange/5 blur-[120px]" />
    <div className="shell relative">
      <div className="grid min-w-0 gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
        <div><p className="eyebrow">რატომ GSM MOTORS</p><h2 className="title">სტაბილური, კონტროლირებადი და ეფექტური ავტოზრუნვა</h2></div>
        <div className="min-w-0 border-l-2 border-orange pl-5 sm:pl-8"><p className="break-words text-base leading-8 text-slate-300">GSM MOTORS აერთიანებს პროფესიონალურ გუნდს, თანამედროვე დიაგნოსტიკასა და გამართულ სამუშაო პროცესს — რათა თითოეული ავტომობილი სწრაფად და ხარისხიანად დაუბრუნდეს გზას.</p><p className="mt-5 break-words text-sm leading-7 text-slate-500">ჩვენ ვემსახურებით როგორც ინდივიდუალურ მომხმარებლებს, ისე კომპანიებს, რომლებსაც ყოველდღიური ოპერაციებისთვის საიმედო ავტოპარკი სჭირდებათ.</p></div>
      </div>
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
        {stats.map(({ value, label, icon: Icon }) => <article key={label} className="min-w-0 bg-navy p-6 sm:p-9"><Icon className="h-7 w-7 text-orange" /><p className="mt-7 text-4xl font-black tracking-tight sm:mt-8 sm:text-5xl">{value}</p><p className="mt-3 max-w-xs break-words text-sm leading-6 text-slate-500">{label}</p></article>)}
      </div>
    </div>
  </section>;
}
