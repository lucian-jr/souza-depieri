import { Contato } from "@/components/Contato";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InteligenciaHero } from "@/components/inteligencia/InteligenciaHero";
import { Publicacoes } from "@/components/inteligencia/Publicacoes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/inteligencia");

export default function InteligenciaPage() {
  return (
    <>
      <Header />
      <main>
        <InteligenciaHero />
        <Publicacoes />
        <Contato imageSrc="/refs/images/inteligencia/contato.png" />
      </main>
      <Footer />
    </>
  );
}
