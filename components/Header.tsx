"use client";

import { useState } from "react";
import { Bars3Icon, PhoneIcon, XMarkIcon } from "@heroicons/react/24/outline";

const links = [["მთავარი", "#მთავარი"], ["სერვისები", "#სერვისები"], ["ფლოტი", "#ფლოტი"], ["ავტომობილები", "#ავტომობილები"], ["დაჯავშნა", "#დაჯავშნა"], ["კონტაქტი", "#კონტაქტი"]];

function Logo() {
  return <a href="#მთავარი" className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="მთავარ გვერდზე დაბრუნება">
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-orange text-sm font-black italic text-white shadow-orange sm:h-10 sm:w-10">G</span>
    <span className="min-w-0"><strong className="block text-xs font-black tracking-[.12em] sm:text-sm sm:tracking-[.13em]">GSM MOTORS</strong><small className="mt-1 block text-[8px] font-bold tracking-[.16em] text-orange sm:tracking-[.2em]">ავტოსერვისი</small></span>
  </a>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
    <div className="shell flex h-[72px] items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-10">
      <Logo />
      <nav className="hidden items-center gap-6 xl:flex" aria-label="მთავარი ნავიგაცია">
        {links.map(([label, href]) => <a key={href} href={href} className="text-xs font-semibold text-slate-300 transition hover:text-orange">{label}</a>)}
      </nav>
      <a href="tel:0322192221" className="orange-button ml-auto hidden md:inline-flex xl:ml-0"><PhoneIcon className="h-4 w-4" />0322 19 22 21</a>
      <button onClick={() => setOpen(!open)} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/15 xl:hidden" aria-label="მენიუს გახსნა" aria-expanded={open}>{open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}</button>
    </div>
    {open && <nav className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-ink px-4 py-3 shadow-2xl sm:px-6 xl:hidden">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center break-words border-b border-white/10 text-sm text-slate-200 hover:text-orange">{label}</a>)}
      <a href="tel:0322192221" className="orange-button my-4 w-full"><PhoneIcon className="h-4 w-4" />დარეკვა</a>
    </nav>}
  </header>;
}
