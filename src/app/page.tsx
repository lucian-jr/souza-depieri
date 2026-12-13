import { Atuacao } from "@/components/Atuacao";
import { Contato } from "@/components/Contato";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InteligenciaArtigos } from "@/components/InteligenciaArtigos";
import { InteligenciaDecisoria } from "@/components/InteligenciaDecisoria";
import { Trajetoria } from "@/components/Trajetoria";
import { homePublications } from "@/lib/data/homePublications";
import { practiceAreas } from "@/lib/data/practiceAreas";
import { trajectoryItems } from "@/lib/data/trajectory";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Atuacao areas={practiceAreas} />
        <InteligenciaDecisoria />
        <Trajetoria items={trajectoryItems} />
        <InteligenciaArtigos publications={homePublications} />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
