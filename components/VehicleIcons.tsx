function Base({ children }: { children: React.ReactNode }) { return <svg viewBox="0 0 48 48" className="h-9 w-9 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>; }
export function CarIcon() { return <Base><path d="M8 29l3-10c1-3 3-5 7-5h12c4 0 6 2 7 5l3 10"/><path d="M6 29h36v8H6zM11 37v4M37 37v4M12 30h5M31 30h5M14 22h20"/></Base>; }
export function VanIcon() { return <Base><path d="M7 11h24v26H7zM31 20h6l5 8v9H31zM12 37a4 4 0 1 0 8 0M34 37a4 4 0 1 0 8 0M12 17h14M12 22h14"/></Base>; }
export function TruckIcon() { return <Base><path d="M5 13h25v23H5zM30 22h7l6 8v6H30zM11 36a4 4 0 1 0 8 0M35 36a4 4 0 1 0 8 0"/></Base>; }
export function AmbulanceIcon() { return <Base><path d="M6 12h25v25H6zM31 21h7l5 8v8H31zM13 24h12M19 18v12M12 37a4 4 0 1 0 8 0M35 37a4 4 0 1 0 8 0"/></Base>; }
export function SpecialtyIcon() { return <Base><path d="M7 13h27v23H7zM34 23h5l4 7v6h-9zM14 13V7h12v6M12 36a4 4 0 1 0 8 0M35 36a4 4 0 1 0 8 0M14 21h13M14 26h8"/></Base>; }
