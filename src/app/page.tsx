import { connect, footer, interestsTeaser, nav, profile } from "@content";
import { Background } from "@/components/Background";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { InterestsTeaser } from "@/components/InterestsTeaser";
import { Channels } from "@/components/Channels";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { SiteNav } from "@/components/SiteNav";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { creditsFor } from "@/lib/photoCredits";
import { homeGraph } from "@/lib/structuredData";

const teaserCredits = creditsFor([[interestsTeaser.kicker, interestsTeaser.photo]]);

export default function HomePage() {
  return (
    <>
      <JsonLd graph={homeGraph()} />
      <Background />
      <SiteNav name={profile.name} items={nav} socials={connect.links} />
      <main id="main">
        <Hero />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Channels />
        <InterestsTeaser />
        <Contact />
      </main>
      <Footer name={profile.name} note={footer.note} credits={teaserCredits} />
    </>
  );
}
