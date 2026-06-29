import { AmbulanceIcon, CarIcon, SpecialtyIcon, TruckIcon, VanIcon } from "./VehicleIcons";

const vehicles = [
  ["მსუბუქი ავტომობილები", CarIcon], ["ფურგონები", VanIcon], ["მიკროავტობუსები", VanIcon],
  ["სასწრაფო დახმარების ავტომობილები", AmbulanceIcon], ["კომერციული ტრანსპორტი", TruckIcon], ["სპეციალიზებული ავტომობილები", SpecialtyIcon],
] as const;

export default function Vehicles() {
  return <section id="ავტომობილები" className="section-pad border-y border-white/10 bg-[#090e16]">
    <div className="shell"><div className="text-center"><p className="eyebrow before:hidden">ავტომობილის ტიპები</p><h2 className="title mx-auto">სერვისი ნებისმიერი სამუშაო ამოცანისთვის</h2><p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">ჩვენი ინფრასტრუქტურა გათვლილია როგორც მსუბუქ, ისე კომერციულ და სპეციალიზებულ ტრანსპორტზე.</p></div>
      <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">{vehicles.map(([name, Icon]) => <article key={name} className="group flex min-h-40 min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-panel/60 p-5 transition hover:border-orange/45 hover:bg-panel sm:min-h-48 sm:gap-5 sm:p-6"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-orange/10 text-orange transition group-hover:bg-orange group-hover:text-white sm:h-16 sm:w-16"><Icon /></span><h3 className="min-w-0 break-words text-sm font-bold leading-6 sm:text-base sm:leading-7">{name}</h3></article>)}</div>
    </div>
  </section>;
}
