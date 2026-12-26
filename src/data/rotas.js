export const WHATS = "5598970012213";
export const rotas = [
  { id: "FT-01", de: "São Luís (aeroporto)", para: "Barreirinhas", km: 254, tempo: "4h", compartilhado: 110, privativo: 650, nota: "Saídas 7h, 13h e conforme o voo" },
  { id: "FT-02", de: "São Luís (aeroporto)", para: "Santo Amaro", km: 240, tempo: "4h30", compartilhado: 140, privativo: 780, nota: "Último trecho em 4x4 incluso" },
  { id: "FT-03", de: "Barreirinhas", para: "Atins", km: 38, tempo: "1h15", compartilhado: 90, privativo: 420, nota: "Travessia de balsa + trilha de areia" },
  { id: "FT-04", de: "Barreirinhas", para: "Santo Amaro", km: 110, tempo: "2h30", compartilhado: 120, privativo: 560, nota: "Via estrada e trecho de trilha" },
  { id: "FT-05", de: "São Luís (centro/hotéis)", para: "Barreirinhas", km: 260, tempo: "4h15", compartilhado: 100, privativo: 620, nota: "Busca na porta do hotel" },
  { id: "FT-06", de: "Barreirinhas", para: "Parnaíba / Jericoacoara", km: 380, tempo: "6h30", compartilhado: null, privativo: 1450, nota: "Rota das Emoções, só privativo" },
];
export const frota = [
  { nome: "Van executiva", img: "/images/van-interior.webp", alt: "Interior de van executiva com bancos confortáveis", lugares: "15 passageiros", malas: "15 malas médias", uso: "Compartilhado São Luís ⇄ Barreirinhas", itens: ["Ar-condicionado", "Bancos reclináveis", "USB em todas as fileiras", "Parada programada no caminho"] },
  { nome: "SUV privativo", img: "/images/aeroporto.webp", alt: "Motorista recebendo passageiro no aeroporto ao lado de SUV branca", lugares: "4 passageiros", malas: "4 malas grandes", uso: "Aeroporto e horários sob medida", itens: ["Recepção com plaquinha", "Monitoramento do voo", "Água gelada a bordo", "Cadeirinha infantil sob pedido"] },
  { nome: "4x4 de trilha", img: "/images/hilux-trilha.webp", alt: "Caminhonete 4x4 em trilha de areia entre vegetação e dunas", lugares: "6 passageiros", malas: "Bagagem na caçamba coberta", uso: "Atins, Santo Amaro e trechos de areia", itens: ["Tração 4x4 e motorista local", "Caçamba com bancos e cobertura", "Travessia de balsa inclusa", "Ritmo ajustado à maré"] },
];
export const galeria = [
  { img: "/images/hero.webp", legenda: "Estrada para os Lençóis ao amanhecer" },
  { img: "/images/hilux-trilha.webp", legenda: "Trilha de areia rumo a Atins" },
  { img: "/images/aeroporto.webp", legenda: "Recepção no aeroporto de São Luís" },
  { img: "/images/van-interior.webp", legenda: "Interior da van executiva" },
  { img: "/images/lagoa-estrada.webp", legenda: "Lagoa à beira da estrada" },
  { img: "/images/trilha-detalhe.webp", legenda: "Trecho final em 4x4" },
  { img: "/images/recepcao-detalhe.webp", legenda: "Plaquinha com seu nome na chegada" },
  { img: "/images/estrada-amanhecer.webp", legenda: "Primeira saída do dia" },
];
export const faq = [
  { p: "O preço é por pessoa ou pelo veículo?", r: "No compartilhado, o valor é por pessoa. No privativo, é pelo veículo inteiro, independente de quantos passageiros vão (dentro da capacidade)." },
  { p: "E se meu voo atrasar?", r: "Monitoramos o voo pelo número que você informa na cotação. A espera no aeroporto já está inclusa no privativo, sem taxa extra por atraso do voo." },
  { p: "Onde é o embarque no compartilhado?", r: "Em São Luís, no aeroporto ou nos hotéis da orla; em Barreirinhas, na sua pousada. Confirmamos o ponto e o horário pelo WhatsApp na véspera." },
  { p: "Como funciona o trecho para Atins e Santo Amaro?", r: "O asfalto termina antes: fazemos a travessia de balsa (Atins) e o trecho de areia em 4x4 com motorista local. O horário é ajustado à maré e já está tudo incluso no preço." },
  { p: "Posso cancelar ou remarcar?", r: "Remarcação sem custo até 24h antes. Cancelamento com reembolso integral até 48h antes da saída." },
  { p: "Quais formas de pagamento?", r: "Pix, cartão de crédito ou pagamento ao motorista no embarque. No privativo pedimos 30% para reservar o veículo." },
];
export const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
