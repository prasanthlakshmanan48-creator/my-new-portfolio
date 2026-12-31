import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Prasanth L — Biomedical Engineering Portfolio",
  description: "Biomedical Engineering undergraduate at Dr. NGP Institute of Technology, Coimbatore. Hands-on experience in medical devices, clinical hospital equipment, ESP32/IoT healthcare systems, and data analytics.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Prasanth L — Biomedical Engineering Portfolio",
    description: "Biomedical Engineering undergraduate at Dr. NGP Institute of Technology, Coimbatore. Hands-on experience in medical devices, clinical hospital equipment, ESP32/IoT healthcare systems, and data analytics.",
    images: ["/images/prasanth-1.jpg"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9U6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpZJMnuECpwUxJBOm_OJBCaaD30YfKfjZZoLvZvl-Molsg.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/onest/v11/gNMKW3F-SZuj7xmf-HY.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
