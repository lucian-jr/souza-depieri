import { AreasDePratica } from "@/components/atuacao/AreasDePratica";
import { AtuacaoHero } from "@/components/atuacao/AtuacaoHero";
import { SolucoesEstrategicas } from "@/components/atuacao/SolucoesEstrategicas";
import { Contato } from "@/components/Contato";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { practiceDisciplines } from "@/lib/data/practiceDisciplines";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/atuacao");

export default function AtuacaoPage() {
  return (
    <>
      <Header />
      <main>
        <AtuacaoHero />
        <AreasDePratica areas={practiceDisciplines} />
        <SolucoesEstrategicas />
        <Contato imageSrc="/refs/images/atuacao/contato.png" />
      </main>
      <Footer />
    </>
  );
}
