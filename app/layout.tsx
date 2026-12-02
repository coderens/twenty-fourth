import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TWENTY-FOURTH — Independent Uniform",
  description: "Independent uniform for those who move culture forward. Explore the latest TWENTY-FOURTH collection.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
