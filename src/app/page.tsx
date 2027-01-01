import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import { googleVerification } from "@/lib/search-verification";

// Lazy load the About component (and any heavy animations within it like Activity)
const About = dynamic(() => import("@/components/About"), { 
  ssr: true,
  // Add a simple fallback for smoother experience if needed, though default is fine
});

const verification = googleVerification({ SITE_URL: process.env.SITE_URL, VERCEL: process.env.VERCEL, STORK_GOOGLE_VERIFICATION: process.env.STORK_GOOGLE_VERIFICATION });
export const metadata = {
  alternates: { canonical: "/" },
  ...(verification ? { verification: { google: verification } } : {}),
};

export default function Home() {
  return (
    <main className="w-full flex flex-col overflow-hidden">
      <Hero />
      <About />
    </main>
  );
}

