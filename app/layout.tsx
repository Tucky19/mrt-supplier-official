// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "MRT Supplier Co., Ltd. | Industrial Parts, Filters & Bearings",
  description:
    "ผู้จัดจำหน่ายอะไหล่อุตสาหกรรม ไส้กรอง และตลับลูกปืนสำหรับโรงงานอุตสาหกรรม รถแทรคเตอร์ และรถงานหนัก – ส่งด่วน 24–48 ชม. ออกใบเสนอราคาภายใน 10 นาที",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="th">
      <body>
        {/* GA4 */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
