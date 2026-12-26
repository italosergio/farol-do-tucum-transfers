import { useMemo, useState } from "react";
import { rotas, brl, WHATS } from "../data/rotas.js";

export default function Simulador({ rotaId, setRotaId }) {
  const [tipo, setTipo] = useState("compartilhado");
  const [pax, setPax] = useState(2);
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [nome, setNome] = useState("");
  const [voo, setVoo] = useState("");
  const [cadeirinha, setCadeirinha] = useState(false);
  const [parada, setParada] = useState(false);
  const rota = rotas.find((r) => r.id === rotaId) || rotas[0];
  const tipoEfetivo = rota.compartilhado == null ? "privativo" : tipo;
  const total = useMemo(() => {
    let t = tipoEfetivo === "compartilhado" ? rota.compartilhado * pax : rota.privativo;
    if (parada) t += 60;
    return t;
  }, [rota, tipoEfetivo, pax, parada]);
  const msg = [
    `Olá! Quero cotar um transfer com a Farol do Tucum.`,
    `Rota: ${rota.de} → ${rota.para} (${rota.id})`,
    `Tipo: ${tipoEfetivo} · ${pax} passageiro(s)`,
    data ? `Data: ${data.split("-").reverse().join("/")}${hora ? ` às ${hora}` : ""}` : null,
    voo ? `Voo: ${voo}` : null,
    cadeirinha ? "Preciso de cadeirinha infantil." : null,
    parada ? "Quero uma parada extra no caminho (+R$ 60)." : null,
    `Total estimado no site: ${brl(total)}`,
    nome ? `Nome: ${nome}` : null,
  ].filter(Boolean).join("\n");
  return (
    <section className="secao cotacao" id="cotacao">
      <div className="secao-cab">
        <span className="km">KM 03</span>
        <h2>Cotação na hora</h2>
        <p>Monte o trajeto e veja o preço fechado. Ao enviar, a conversa já chega pronta no nosso WhatsApp.</p>
      </div>
      <div className="cotacao-grade">
        <form className="cotacao-form" onSubmit={(e) => e.preventDefault()}>
          <label className="campo largo">Rota
            <select value={rotaId} onChange={(e) => setRotaId(e.target.value)}>
              {rotas.map((r) => <option key={r.id} value={r.id}>{r.id} · {r.de} → {r.para}</option>)}
            </select>
          </label>
          <fieldset className="campo largo tipo">
            <legend>Tipo de transfer</legend>
            <button type="button" className={tipoEfetivo === "compartilhado" ? "ativo" : ""} disabled={rota.compartilhado == null} onClick={() => setTipo("compartilhado")}>
              Compartilhado{rota.compartilhado ? ` · ${brl(rota.compartilhado)}/pessoa` : " · indisponível"}
            </button>
            <button type="button" className={tipoEfetivo === "privativo" ? "ativo" : ""} onClick={() => setTipo("privativo")}>
              Privativo · {brl(rota.privativo)}/veículo
            </button>
          </fieldset>
          <label className="campo">Passageiros
            <input type="number" min="1" max="15" value={pax} onChange={(e) => setPax(Math.max(1, Math.min(15, Number(e.target.value) || 1)))} />
          </label>
          <label className="campo">Data<input type="date" value={data} onChange={(e) => setData(e.target.value)} /></label>
          <label className="campo">Horário<input type="time" value={hora} onChange={(e) => setHora(e.target.value)} /></label>
          <label className="campo">Nº do voo (se houver)<input type="text" placeholder="Ex.: LA3402" value={voo} onChange={(e) => setVoo(e.target.value)} /></label>
          <label className="campo largo">Seu nome<input type="text" placeholder="Como o motorista te chama na plaquinha" value={nome} onChange={(e) => setNome(e.target.value)} /></label>
          <label className="check"><input type="checkbox" checked={cadeirinha} onChange={(e) => setCadeirinha(e.target.checked)} /> Cadeirinha infantil (grátis)</label>
          <label className="check"><input type="checkbox" checked={parada} onChange={(e) => setParada(e.target.checked)} /> Parada extra no caminho (+R$ 60)</label>
        </form>
        <aside className="ticket" aria-live="polite">
          <span className="ticket-topo">FAROL DO TUCUM · {rota.id}</span>
          <p className="ticket-rota">{rota.de}<span>→</span>{rota.para}</p>
          <dl>
            <div><dt>Distância</dt><dd>{rota.km} km · ≈{rota.tempo}</dd></div>
            <div><dt>Tipo</dt><dd>{tipoEfetivo === "compartilhado" ? `Compartilhado × ${pax}` : "Privativo (veículo todo)"}</dd></div>
            {parada && <div><dt>Parada extra</dt><dd>{brl(60)}</dd></div>}
            <div><dt>Espera por atraso de voo</dt><dd>Inclusa</dd></div>
          </dl>
          <p className="ticket-total"><small>TOTAL ESTIMADO</small>{brl(total)}</p>
          <a className="btn btn-sinal btn-grande" href={`https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">Enviar cotação no WhatsApp</a>
          <p className="ticket-nota">Sem compromisso: confirmamos disponibilidade e ponto de embarque na conversa.</p>
        </aside>
      </div>
    </section>
  );
}
