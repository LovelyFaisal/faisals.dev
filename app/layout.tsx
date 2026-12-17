import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import Footer from "@/components/footer";
import "./globals.css";
import Header from "@/components/header";
import NavigationProgress from "@/components/progress-provider";
import HideOnCourse from "@/components/hide-on-course";
import { GoogleAnalytics } from "@next/third-parties/google";

const IBMPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "فيصل الحربي - مهندس برمجيات",
  description:
    "موقع شخصي لفيصل الحربي، مهندس برمجيات متخصص في تطوير الويب. استكشف مقالاتي، مشاريعي، ومهاراتي التقنية.",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${IBMPlexSansArabic.className} antialiased`}>
        <NavigationProgress />
        <HideOnCourse>
          <Header />
        </HideOnCourse>
        {children}
        {modal}
        <HideOnCourse>
          <Footer />
        </HideOnCourse>
        <GoogleAnalytics gaId="G-52TTV89PZ1" />
      </body>
    </html>
  );
}
