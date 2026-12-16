import "./globals.css";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const body = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://www.czonesoftware.com"),
  title: {
    default: "CZone Software | IT Staffing & Managed IT Services India",
    template: "%s | CZone Software",
  },
  description:
    "IT staffing, managed IT operations, application support, project management, back office and web services from Bengaluru and Hyderabad, across India.",
  openGraph: {
    type: "website",
    title: "CZone Software — IT Services, Staffing & Operations Partner in India",
    description:
      "Vetted IT talent, 24x7 IT operations, application and infrastructure support, PMaaS, back office and web services — one accountable partner, across India.",
    url: "https://www.czonesoftware.com/",
    siteName: "CZone Software",
    images: [
      {
        url: "https://www.czonesoftware.com/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "IT professionals collaborating on cloud and infrastructure dashboards in a modern office, with the CZone Software logo on the glass wall",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/*
          Chat widget slot.
          No chat widget is loaded. Add the replacement widget here when it is ready.
        */}
      </body>
    </html>
  );
}
