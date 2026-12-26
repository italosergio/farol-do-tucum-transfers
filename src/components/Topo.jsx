import { rotas, WHATS } from "../data/rotas.js";

export function Logo() {
  return (
    <span className="logo">
      <span className="logo-sinal" aria-hidden="true"><i /></span>
      <span className="logo-texto">Farol do Tucum<small>TRANSFERS · LENÇÓIS MARANHENSES</small></span>
    </span>
  );
}

export function Header() {
  return (
    <header className="topo">
      <a href="#inicio" className="topo-logo"><Logo /></a>
      <nav className="topo-nav">
        <a href="#rotas">Rotas e preços</a>
        <a href="#frota">Frota</a>
        <a href="#como">Como funciona</a>
        <a href="#galeria">Galeria</a>
        <a href="#faq">Dúvidas</a>
      </nav>
      <a className="btn btn-sinal topo-cta" href={`https://wa.me/${WHATS}?text=${encodeURIComponent("Olá! Quero cotar um transfer com a Farol do Tucum.")}`} target="_blank" rel="noreferrer">Cotar no WhatsApp</a>
    </header>
  );
}

export function Hero({ rotaId, setRotaId }) {
  const irCotar = (e) => {
    e.preventDefault();
    document.getElementById("cotacao")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="hero" id="inicio">
      <img className="hero-foto" src="/images/hero.webp" alt="Van branca em estrada cercada de palmeiras, com dunas e lagoa ao fundo ao amanhecer" />
      <div className="hero-veu" />
      <div className="hero-conteudo">
        <p className="hero-placa">SÃO LUÍS ⇄ BARREIRINHAS · SANTO AMARO · ATINS</p>
        <h1>Você pousa.<br />A gente já está<br /><em>na estrada.</em></h1>
        <p className="hero-sub">Transfer com preço fechado, motorista esperando com plaquinha e o trecho de areia resolvido — sem você precisar negociar nada na chegada.</p>
        <ul className="hero-marcas">
          <li>Preço fechado, sem surpresa</li>
          <li>Espera inclusa se o voo atrasar</li>
          <li>Busca na porta da pousada</li>
        </ul>
      </div>
      <form className="console" onSubmit={irCotar} aria-label="Cotação rápida">
        <span className="console-titulo">CONSOLE DE DESPACHO</span>
        <label>Rota
          <select value={rotaId} onChange={(e) => setRotaId(e.target.value)}>
            {rotas.map((r) => <option key={r.id} value={r.id}>{r.de} → {r.para}</option>)}
          </select>
        </label>
        <label>Data<input type="date" name="data" /></label>
        <label>Passageiros<input type="number" name="pax" min="1" max="15" defaultValue="2" /></label>
        <button className="btn btn-sinal" type="submit">Ver preço e cotar →</button>
      </form>
    </section>
  );
}
