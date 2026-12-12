import type { Metadata } from "next";
import { Contato } from "@/components/Contato";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InteligenciaHero } from "@/components/inteligencia/InteligenciaHero";
import { Publicacoes } from "@/components/inteligencia/Publicacoes";

export const metadata: Metadata = {
  title: "Inteligência | Souza Depieri Advogados",
  description:
    "Um espaço dedicado à análise das transformações jurídicas, regulatórias, tecnológicas e empresariais que impactam organizações e lideranças.",
};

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
