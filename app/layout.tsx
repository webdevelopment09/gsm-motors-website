import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "GSM MOTORS | პროფესიონალური ავტოსერვისი თბილისში",
  description: "პროფესიონალური ავტოსერვისი, დიაგნოსტიკა, საბურავები, ავტონაწილები და კორპორატიული ფლოტის მომსახურება თბილისში.",
  keywords: ["ავტოსერვისი თბილისში", "ავტომობილის დიაგნოსტიკა", "ფლოტის მომსახურება", "საბურავების სერვისი", "კომერციული ავტომობილების სერვისი"],
  openGraph: {
    title: "GSM MOTORS | პროფესიონალური ავტოსერვისი თბილისში",
    description: "მსუბუქი და კომერციული ავტომობილების სრული ტექნიკური მომსახურება.",
    images: [{ url: "/images/gsm-hero.png", width: 1708, height: 921 }],
    type: "website",
    locale: "ka_GE",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ka" className="scroll-smooth"><body>{children}</body></html>;
}
