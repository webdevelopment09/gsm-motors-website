import { ArrowUpRightIcon, BoltIcon, Cog6ToothIcon, CpuChipIcon, TruckIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/outline";

const services = [
  ["კომპიუტერული დიაგნოსტიკა", "ზუსტი შემოწმება თანამედროვე სადიაგნოსტიკო სისტემებით.", CpuChipIcon],
  ["მექანიკური შეკეთება", "ძრავის, სავალი ნაწილისა და ძირითადი მექანიზმების პროფესიონალური შეკეთება.", WrenchScrewdriverIcon],
  ["საბურავების სერვისი", "მონტაჟი, ბალანსირება და საბურავების სრული სეზონური მომსახურება.", Cog6ToothIcon],
  ["ავტონაწილები", "შესაბამისი და ხარისხიანი ნაწილების შერჩევა თქვენი ავტომობილისთვის.", BoltIcon],
  ["კომერციული ავტომობილების სერვისი", "ბიზნესისთვის კრიტიკული ტრანსპორტის სწრაფი და გეგმური მომსახურება.", TruckIcon],
  ["ფლოტის მომსახურება", "ავტოპარკის ტექნიკური მდგომარეობის კონტროლი და მომსახურების კოორდინაცია.", Cog6ToothIcon],
  ["სასწრაფო დახმარების ავტომობილების სერვისი", "სპეციალური დანიშნულების ტრანსპორტის პასუხისმგებლიანი ტექნიკური მხარდაჭერა.", BoltIcon],
  ["მიკროავტობუსებისა და ფურგონების მომსახურება", "ფურგონებისა და სამგზავრო მიკროავტობუსების სრული სერვისი.", TruckIcon],
] as const;

export default function Services() {
  return <section id="სერვისები" className="section-pad border-y border-white/10 bg-[#090e16]">
    <div className="shell"><p className="eyebrow">ჩვენი სერვისები</p><div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><h2 className="title">ყველაფერი თქვენი ავტომობილის გამართული მუშაობისთვის</h2><p className="max-w-sm text-sm leading-7 text-slate-500">ინდივიდუალური და კორპორატიული ავტომობილების სრული ტექნიკური მხარდაჭერა ერთ სივრცეში.</p></div>
      <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map(([name, text, Icon], i) => <article key={name} className="group flex min-h-[250px] min-w-0 flex-col rounded-2xl border border-white/10 bg-panel/70 p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-orange/50 hover:bg-panel sm:min-h-[290px] sm:p-6">
          <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl border border-orange/25 bg-orange/10 text-orange"><Icon className="h-6 w-6" /></span><span className="text-[10px] text-slate-700">0{i + 1}</span></div>
          <h3 className="mt-6 break-words text-base font-bold leading-7 sm:mt-7 sm:text-lg">{name}</h3><p className="mt-3 break-words text-sm leading-6 text-slate-500">{text}</p>
          <a href="#დაჯავშნა" className="mt-auto flex min-h-11 items-end gap-2 break-words pt-6 text-xs font-bold text-orange">სერვისის მოთხოვნა <ArrowUpRightIcon className="h-4 w-4 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
        </article>)}
      </div>
    </div>
  </section>;
}
