import type { Metadata } from "next";
import Poster, { type CastEntry } from "@/components/Poster";
import Dial from "@/components/Dial";
import Ten from "@/components/Ten";
import Cv from "@/components/Cv";
import Footer from "@/components/Footer";
import Paper from "@/components/Paper";
import Menu from "@/components/Menu";
import { studies, work, years } from "@/lib/cv";
import { viewInitScript } from "@/lib/view";
import { profileStructuredData } from "@/lib/seo";

const cast: readonly CastEntry[] = [...work, ...studies].map((entry) => ({
  id: entry.id,
  name: entry.poster?.name ?? entry.name,
  role: entry.poster?.role ?? entry.role,
  years: years(entry),
  line: entry.poster?.line ?? entry.short,
  proof: entry.poster?.proof,
  listed: !!entry.poster,
}));

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function Home() {
  return (
    <>
      {/* First, so the right view is chosen before anything below is painted. */}
      <script dangerouslySetInnerHTML={{ __html: viewInitScript }} />
      <script
        id="profile-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content" tabIndex={-1}>
        <Poster cast={cast} />
        <Dial />
        <Ten />
        <Cv />
      </main>
      <Footer />
      <Menu />
      <Paper />
    </>
  );
}
