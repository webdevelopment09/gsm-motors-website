"use client";

import { useState } from "react";
import { CalendarDaysIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

const vehicleTypes = ["მსუბუქი ავტომობილი", "ფურგონი", "მიკროავტობუსი", "სასწრაფო დახმარების ავტომობილი", "კომერციული ტრანსპორტი", "სპეციალიზებული ავტომობილი"];
const serviceTypes = ["კომპიუტერული დიაგნოსტიკა", "მექანიკური შეკეთება", "საბურავების სერვისი", "ავტონაწილები", "კომერციული ავტომობილების სერვისი", "ფლოტის მომსახურება", "სხვა მომსახურება"];

export default function Booking() {
  const [sent, setSent] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); event.currentTarget.reset(); }
  const field = "min-h-12 w-full min-w-0 rounded-xl border border-white/10 bg-ink px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-orange focus:ring-2 focus:ring-orange/10";
  return <section id="დაჯავშნა" className="section-pad relative overflow-hidden border-y border-white/10 bg-[#090e16]">
    <div className="absolute left-1/2 top-1/2 h-96 w-3/4 -translate-x-1/2 -translate-y-1/2 bg-orange/5 blur-[150px]" />
    <div className="shell relative grid min-w-0 gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div><p className="eyebrow">სერვისის მოთხოვნა</p><h2 className="title">დაგეგმეთ ვიზიტი რამდენიმე ნაბიჯში</h2><p className="mt-6 max-w-lg text-sm leading-7 text-slate-500">შეავსეთ მოთხოვნა და ჩვენი გუნდი დაგიკავშირდებათ დეტალებისა და ვიზიტის დროის დასადასტურებლად.</p>
        <div className="mt-8 rounded-2xl border border-orange/20 bg-orange/5 p-5"><CalendarDaysIcon className="h-7 w-7 text-orange" /><p className="mt-4 text-sm font-bold">კორპორატიული ფლოტისთვის</p><p className="mt-2 text-xs leading-6 text-slate-500">მიუთითეთ ავტომობილების რაოდენობა დამატებითი ინფორმაციის ველში.</p></div>
      </div>
      <form onSubmit={submit} className="min-w-0 rounded-3xl border border-white/10 bg-panel/80 p-4 shadow-2xl sm:p-8" aria-label="სერვისის მოთხოვნის ფორმა">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="min-w-0"><span className="mb-2 block text-xs font-bold text-slate-300">სახელი</span><input required name="name" className={field} placeholder="თქვენი სახელი" /></label>
          <label className="min-w-0"><span className="mb-2 block text-xs font-bold text-slate-300">ტელეფონი</span><input required name="phone" type="tel" inputMode="tel" className={field} placeholder="ტელეფონის ნომერი" /></label>
          <label className="min-w-0"><span className="mb-2 block text-xs font-bold text-slate-300">ავტომობილის ტიპი</span><select required name="vehicle" defaultValue="" className={field}><option value="" disabled>აირჩიეთ ტიპი</option>{vehicleTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="min-w-0"><span className="mb-2 block text-xs font-bold text-slate-300">სასურველი სერვისი</span><select required name="service" defaultValue="" className={field}><option value="" disabled>აირჩიეთ სერვისი</option>{serviceTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="min-w-0 sm:col-span-2"><span className="mb-2 block text-xs font-bold text-slate-300">სასურველი თარიღი</span><input required name="date" type="date" className={`${field} [color-scheme:dark]`} /></label>
          <label className="min-w-0 sm:col-span-2"><span className="mb-2 block text-xs font-bold text-slate-300">დამატებითი ინფორმაცია</span><textarea name="message" rows={5} className={`${field} resize-none`} placeholder="აღწერეთ ავტომობილის მდგომარეობა ან სასურველი მომსახურება" /></label>
        </div>
        {sent && <div role="status" className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/5 px-4 py-3 text-sm text-emerald-200"><CheckCircleIcon className="h-5 w-5 shrink-0" />მოთხოვნა მიღებულია. ჩვენი გუნდი მალე დაგიკავშირდებათ.</div>}
        <button className="orange-button mt-6 w-full">გაგზავნა</button>
      </form>
    </div>
  </section>;
}
