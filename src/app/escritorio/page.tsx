import { Contato } from "@/components/Contato";
import { EscritorioHero } from "@/components/escritorio/EscritorioHero";
import { Fundador } from "@/components/escritorio/Fundador";
import { NossoMetodo } from "@/components/escritorio/NossoMetodo";
import { VisaoAbordagem } from "@/components/escritorio/VisaoAbordagem";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/escritorio");

export default function EscritorioPage() {
  return (
    <>
      <Header />
      <main>
        <EscritorioHero />
        <VisaoAbordagem />
        <NossoMetodo />
        <Fundador />
        <Contato imageSrc="/refs/images/escritorio/contato.png" />
      </main>
      <Footer />
    </>
  );
}
