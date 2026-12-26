import { useState } from "react";
import { rotas, frota, galeria, faq, brl } from "../data/rotas.js";

export function Rotas({ setRotaId }) {
  const escolher = (id) => {
    setRotaId(id);
    document.getElementById("cotacao")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="secao" id="rotas">
      <div className="secao-cab">
        <span className="km">KM 01</span>
        <h2>Rotas e preços fechados</h2>
        <p>Valor final, com pedágio, balsa e trecho de areia inclusos. Toque numa rota para cotar.</p>
      </div>
      <div className="rotas">
        {rotas.map((r) => (
          <article className="rota" key={r.id}>
            <span className="rota-escudo">{r.id}</span>
            <div className="rota-trajeto">
              <strong>{r.de}</strong>
              <span className="rota-linha" aria-hidden="true"><i /></span>
              <strong>{r.para}</strong>
              <small>{r.km} km · ≈{r.tempo} · {r.nota}</small>
            </div>
            <div className="rota-precos">
              {r.compartilhado ? <p><small>COMPARTILHADO</small>{brl(r.compartilhado)}<span>/pessoa</span></p> : <p className="rota-sem"><small>COMPARTILHADO</small>—</p>}
              <p><small>PRIVATIVO</small>{brl(r.privativo)}<span>/veículo</span></p>
            </div>
            <button className="btn btn-asfalto" onClick={() => escolher(r.id)}>Cotar esta rota</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Frota() {
  return (
    <section className="secao secao-escura" id="frota">
      <div className="secao-cab">
        <span className="km">KM 02</span>
        <h2>A frota certa para cada trecho</h2>
        <p>Asfalto, aeroporto ou areia: cada rota sai no veículo que o caminho pede.</p>
      </div>
      <div className="frota">
        {frota.map((v) => (
          <article className="veiculo" key={v.nome}>
            <img src={v.img} alt={v.alt} loading="lazy" />
            <div className="veiculo-corpo">
              <h3>{v.nome}</h3>
              <p className="veiculo-uso">{v.uso}</p>
              <p className="veiculo-specs"><span>{v.lugares}</span><span>{v.malas}</span></p>
              <ul>{v.itens.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ComoFunciona() {
  const passos = [
    ["Você cota em 1 minuto", "Escolhe a rota, a data e quantas pessoas vão. O preço aparece na hora, fechado."],
    ["Confirmamos no WhatsApp", "Ponto de embarque, nome na plaquinha e número do voo — tudo amarrado na véspera."],
    ["Motorista esperando", "No aeroporto ou na porta da pousada, com seu nome na plaquinha e água gelada a bordo."],
    ["Chegada sem negociação", "Pedágio, balsa e areia já estão no preço. Você só desce e começa a viagem."],
  ];
  return (
    <section className="secao" id="como">
      <div className="secao-cab">
        <span className="km">KM 04</span>
        <h2>Como funciona</h2>
      </div>
      <ol className="passos">
        {passos.map(([t, d], i) => (
          <li key={t}><span className="passo-marco">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </section>
  );
}

export function Galeria() {
  const [aberta, setAberta] = useState(null);
  return (
    <section className="secao secao-escura" id="galeria">
      <div className="secao-cab">
        <span className="km">KM 05</span>
        <h2>Da janela do transfer</h2>
        <p>O caminho já é parte da viagem. Toque para ampliar.</p>
      </div>
      <div className="galeria">
        {galeria.map((g, i) => (
          <button key={g.img + i} className={i === 0 ? "galeria-item grande" : "galeria-item"} onClick={() => setAberta(g)}>
            <img src={g.img} alt={g.legenda} loading="lazy" />
            <span>{g.legenda}</span>
          </button>
        ))}
      </div>
      {aberta && (
        <div className="lightbox" role="dialog" aria-label={aberta.legenda} onClick={() => setAberta(null)}>
          <img src={aberta.img} alt={aberta.legenda} />
          <p>{aberta.legenda}</p>
          <button className="lightbox-fechar" aria-label="Fechar">×</button>
        </div>
      )}
    </section>
  );
}

export function Faq() {
  return (
    <section className="secao" id="faq">
      <div className="secao-cab">
        <span className="km">KM 06</span>
        <h2>Dúvidas de quem vai embarcar</h2>
      </div>
      <div className="faq">
        {faq.map((f) => (
          <details key={f.p}><summary>{f.p}</summary><p>{f.r}</p></details>
        ))}
      </div>
    </section>
  );
}
