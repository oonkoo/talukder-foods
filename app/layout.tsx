import type { Metadata } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";
import "./globals.css";

// Both families cover Bangla and Latin, so product names match in either script.
const baloo = Baloo_Da_2({
  subsets: ["latin", "bengali"],
  variable: "--font-baloo",
});
const hind = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "600"],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  title: {
    default: "Talukder Foods | Bakery and snacks from Bangladesh since 1981",
    template: "%s | Talukder Foods",
  },
  description:
    "Bread, toast, cookies, chanachur and lachcha semai from Talukder Foods, a Bangladeshi bakery founded in 1981. Export enquiries welcome.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(baloo.variable, hind.variable)}>
      <body className="font-sans">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
