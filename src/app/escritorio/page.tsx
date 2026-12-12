import type { Metadata } from "next";
import { Contato } from "@/components/Contato";
import { EscritorioHero } from "@/components/escritorio/EscritorioHero";
import { Fundador } from "@/components/escritorio/Fundador";
import { NossoMetodo } from "@/components/escritorio/NossoMetodo";
import { VisaoAbordagem } from "@/components/escritorio/VisaoAbordagem";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "O Escritório | Souza Depieri Advogados",
  description:
    "O Souza Depieri Advogados nasce da compreensão de que os desafios contemporâneos das organizações raramente pertencem a uma única disciplina.",
};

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
