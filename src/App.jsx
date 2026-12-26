import { useState } from "react";
import { Header, Hero, Logo } from "./components/Topo.jsx";
import { Rotas, Frota, ComoFunciona, Galeria, Faq } from "./components/Secoes.jsx";
import Simulador from "./components/Simulador.jsx";
import { WHATS } from "./data/rotas.js";

export default function App() {
  const [rotaId, setRotaId] = useState("FT-01");
  return (
    <>
      <Header />
      <main>
        <Hero rotaId={rotaId} setRotaId={setRotaId} />
        <Rotas setRotaId={setRotaId} />
        <Frota />
        <Simulador rotaId={rotaId} setRotaId={setRotaId} />
        <ComoFunciona />
        <Galeria />
        <Faq />
        <section className="chamada">
          <h2>Próxima saída: a sua.</h2>
          <p>Conta pra gente de onde você vem e para onde vai — respondemos com preço fechado e horário.</p>
          <a className="btn btn-sinal btn-grande" href={`https://wa.me/${WHATS}?text=${encodeURIComponent("Olá! Quero cotar um transfer com a Farol do Tucum.")}`} target="_blank" rel="noreferrer">Chamar no WhatsApp (98) 97001-2213</a>
        </section>
      </main>
      <footer className="rodape">
        <Logo />
        <p>Farol do Tucum Transfers · Barreirinhas/MA · Atendimento todos os dias, das 5h às 23h</p>
        <p className="rodape-nota">Empresa fictícia criada como conceito de portfólio. Rotas e preços ilustrativos.</p>
      </footer>
      <a className="whats-flutuante" href={`https://wa.me/${WHATS}?text=${encodeURIComponent("Olá! Quero cotar um transfer com a Farol do Tucum.")}`} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.2-2.8-1.2-4.3 0-4.6 3.7-8.3 8.2-8.3s8.2 3.7 8.2 8.3-3.7 8.1-8.2 8.1zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1-2.3-1.1-3.8-2-5.3-4.5-.4-.7.4-.6 1.1-2.1.1-.2 0-.4 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1 1.2 2.4 2.7 4 4.6 5.2 1.7 1.1 2.4 1.2 3.3 1 1-.2 1.5-.7 1.7-1.1.2-.5.2-.8.1-.9 0-.1-.2-.2-.4-.3z"/></svg>
      </a>
    </>
  );
}
