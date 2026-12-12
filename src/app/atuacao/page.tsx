import type { Metadata } from "next";
import { AreasDePratica } from "@/components/atuacao/AreasDePratica";
import { AtuacaoHero } from "@/components/atuacao/AtuacaoHero";
import { SolucoesEstrategicas } from "@/components/atuacao/SolucoesEstrategicas";
import { Contato } from "@/components/Contato";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { practiceDisciplines } from "@/lib/data/practiceDisciplines";

export const metadata: Metadata = {
  title: "Atuação | Souza Depieri Advogados",
  description:
    "Soluções jurídicas construídas a partir da compreensão do negócio. A atuação do Souza Depieri Advogados combina profundidade técnica e visão estratégica.",
};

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
