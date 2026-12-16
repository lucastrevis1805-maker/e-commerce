// Catálogo de Periféricos de Alta Performance - ApexGear
const PRODUCTS = [
  {
    id: "mouse-viper-8k",
    name: "Apex Viper X1 Wireless 8K",
    shortName: "Apex Viper X1",
    category: "mouses",
    categoryLabel: "Mouses",
    skillTag: "Mira & Precisão Cirúrgica",
    skillMetric: "-38% tempo de micro-ajuste",
    price: 549.90,
    oldPrice: 699.90,
    rating: 4.9,
    reviewsCount: 342,
    badge: "Mais Vendido",
    image: "assets/img/mouse-pro.jpg",
    shortDesc: "Mouse ultraleve de 49g com sensor óptico de 30.000 DPI e polling rate nativo de 8000Hz sem fio para rastreamento sem falhas.",
    fullDesc: "Projetado com jogadores de FPS competitivo, o Apex Viper X1 elimina qualquer arrasto físico e atraso de sinal. Seu chassi simétrico em liga de magnésio e polímero ultraleve permite flicks explosivos e micro-ajustes milimétricos na cabeça do oponente, mantendo a estabilidade mesmo em sessões de 8 horas.",
    skillBenefits: [
      "Polling rate de 8000Hz (0.125ms) garante que cada pixel movido seja registrado instantaneamente na tela.",
      "Peso pena de apenas 49g reduz a fadiga no pulso e melhora o controle de recoil e tracking contínuo.",
      "Switches ópticos de 90M de cliques eliminam o debounce delay, dando vantagem real em duelos 1v1."
    ],
    specs: {
      "Sensor": "ApexFocus 30K Óptico (750 IPS / 50G)",
      "Peso": "49 gramas (sem furos)",
      "Polling Rate": "Até 8000Hz Wireless / Cabeado",
      "Conectividade": "2.4GHz HyperSpeed + USB-C Paracord",
      "Bateria": "Até 85 horas (1000Hz)",
      "Skates": "100% PTFE Virgem arredondado"
    },
    variants: ["Preto Carbono", "Ciano Edição Pro"]
  },
  {
    id: "teclado-pulse-he",
    name: "Apex Pulse 65% Rapid Trigger",
    shortName: "Apex Pulse 65% HE",
    category: "teclados",
    categoryLabel: "Teclados",
    skillTag: "Reflexo & Counter-Strafe",
    skillMetric: "Atuação 0.1mm instantânea",
    price: 789.90,
    oldPrice: 949.90,
    rating: 4.9,
    reviewsCount: 218,
    badge: "Tecnologia Hall Effect",
    image: "assets/img/teclado-hall.jpg",
    shortDesc: "Teclado magnético Hall Effect 65% com Rapid Trigger ajustável de 0.1mm a 4.0mm para paradas instantâneas e movimentação perfeita.",
    fullDesc: "Domine o counter-strafe e as mecânicas de movimentação avançada. Diferente de switches mecânicos tradicionais que exigem retorno fixo, os switches magnéticos do Apex Pulse detectam a altura exata da tecla em tempo real, resetando o comando no instante em que você levanta o dedo.",
    skillBenefits: [
      "Rapid Trigger dinâmico zera o tempo morto entre pressionar A e D em jogos táticos como Valorant e CS2.",
      "Formato compacto 65% libera até 30% mais espaço na mesa para movimentos amplos de mouse em baixa sensibilidade.",
      "Case em alumínio CNC com amortecimento poroso garante acústica limpa e zero vibração."
    ],
    specs: {
      "Switches": "Magnéticos Hall Effect Lineares (Lubrificados)",
      "Ponto de Atuação": "Ajustável de 0.1mm a 4.0mm via Web",
      "Rapid Trigger": "Sim, sensibilidade contínua de 0.1mm",
      "Polling Rate": "8000Hz com latência < 0.2ms",
      "Layout": "65% ANSI Compacto (68 teclas PBT Double-Shot)",
      "Construção": "Alumínio Anodizado + Cabo Aviator"
    },
    variants: ["Gunmetal Escuro", "Obsidian Edition"]
  },
  {
    id: "headset-echo-spatial",
    name: "Apex Echo Pro 7.1 Spatial",
    shortName: "Apex Echo Pro",
    category: "audio",
    categoryLabel: "Áudio & Headsets",
    skillTag: "Percepção Sonora & Radar",
    skillMetric: "+42% precisão direcional",
    price: 629.90,
    oldPrice: 749.90,
    rating: 4.8,
    reviewsCount: 185,
    badge: "Áudio Espacial 3D",
    image: "assets/img/headset-pro.jpg",
    shortDesc: "Headset wireless de baixa latência com drivers de grafeno de 50mm afinados para destacar passos, recargas e posicionamento vertical.",
    fullDesc: "Ouvir o inimigo antes que ele apareça na mira muda o resultado da partida. O Apex Echo Pro usa diafragmas de grafeno que evitam distorções em explosões, mantendo os médios e agudos cristalinos para você identificar distância e andar exato dos adversários.",
    skillBenefits: [
      "Perfis de equalização competitiva isolam frequências de passos e trocas de arma sem abafar comunicações.",
      "Isolamento acústico passivo em espuma viscoelástica bloqueia ruídos externos e mantém o foco total.",
      "Microfone cardioide destacável com cancelamento de ruído IA garante callouts limpos para sua equipe."
    ],
    specs: {
      "Drivers": "50mm Grafeno Dinâmico de Neodímio",
      "Resposta de Freq.": "10Hz – 40.000Hz (Hi-Res)",
      "Conexão": "2.4GHz Lossless (<12ms) + Bluetooth 5.3",
      "Microfone": "Boom Unidirecional com Filtro IA",
      "Autonomia": "Até 60 horas de uso contínuo",
      "Peso": "275g com arco de alumínio escovado"
    },
    variants: ["Obsidian Matte", "Titanium Grey"]
  },
  {
    id: "mousepad-glide-matrix",
    name: "Apex Matrix Glass-Infused XL",
    shortName: "Apex Matrix XL",
    category: "mousepads",
    categoryLabel: "Mousepads",
    skillTag: "Consistência & Controle",
    skillMetric: "Atrito zero no início do movimento",
    price: 219.90,
    oldPrice: 279.90,
    rating: 4.9,
    reviewsCount: 410,
    badge: "Superfície Híbrida",
    image: "assets/img/mousepad-pro.jpg",
    shortDesc: "Mousepad XL (490x420mm) com trama híbrida infundida em microesferas de vidro para equilíbrio perfeito entre velocidade e poder de parada.",
    fullDesc: "Um sensor topo de linha precisa de uma superfície previsível. O Apex Matrix combina deslize inicial quase sem atrito estático para tracking suave com uma textura controlada que ajuda você a frear o mouse exatamente sobre o alvo.",
    skillBenefits: [
      "Costura rebaixada abaixo do nível da superfície evita qualquer atrito no antebraço ou pulso.",
      "Base em poliuretano Poron japonês de 4mm adere firmemente à mesa sem deslizar um milímetro.",
      "Resistente à umidade e suor, mantendo exatamente a mesma velocidade do início ao fim do campeonato."
    ],
    specs: {
      "Dimensões": "490 x 420 x 4 mm (XL Quadrado Pro)",
      "Superfície": "Tecido híbrido com micro-trama balanceada",
      "Base": "Poron de alta densidade antiderrapante",
      "Bordas": "Costura ultra-fina rebaixada (Sub-surface)",
      "Velocidade": "Medium-Fast (equilíbrio Speed/Control)",
      "Resistência": "Tratamento hidrofóbico anti-umidade"
    },
    variants: ["Slate Preto / Ciano", "Stealth All-Black"]
  },
  {
    id: "controle-nexus-pro",
    name: "Apex Nexus Pro Paddles",
    shortName: "Apex Nexus Pro",
    category: "controles",
    categoryLabel: "Controles",
    skillTag: "Agilidade & Aim Assist",
    skillMetric: "4 paddles + gatilhos digitais",
    price: 689.90,
    oldPrice: 829.90,
    rating: 4.8,
    reviewsCount: 156,
    badge: "Analógicos Hall Effect",
    image: "assets/img/controle-pro.jpg",
    shortDesc: "Controle competitivo com analógicos magnéticos anti-drift, 4 paddles traseiros remapeáveis e gatilhos com trava tipo clique de mouse.",
    fullDesc: "Nunca mais tire o polegar do analógico direito para pular, deslizar ou recarregar. O Apex Nexus Pro entrega ergonomia profissional com sensores Hall Effect que jamais desenvolvem drift e resposta ultra-rápida de 1000Hz no PC.",
    skillBenefits: [
      "4 paddles traseiros ergonômicos permitem executar drop-shots, slide-cancels e pulos sem perder a mira.",
      "Gatilhos com seletor instantâneo alternam entre curso longo e clique digital de 0.3mm para tiros rápidos.",
      "Analógicos sem zona morta oferecem rastreamento linear e preciso para jogos como Warzone, Apex e Rocket League."
    ],
    specs: {
      "Analógicos": "Hall Effect Zero-Drift com anéis metálicos",
      "Botões Extras": "4 Paddles traseiros remapeáveis on-the-fly",
      "Gatilhos": "Dual-Mode (Analógico / Micro-switch Digital)",
      "Polling Rate": "1000Hz com cabo ou dongle 2.4GHz",
      "Compatibilidade": "PC, PlayStation 5 (via adaptador) & Mobile",
      "Grip": "Texturizado antiderrapante de grau esportivo"
    },
    variants: ["Stealth Carbon", "Cyber Ciano"]
  },
  {
    id: "monitor-horizon-360",
    name: "Apex Horizon 24.5\" 360Hz OLED",
    shortName: "Apex Horizon 360Hz",
    category: "monitores",
    categoryLabel: "Monitores",
    skillTag: "Clareza Visual & Reação",
    skillMetric: "0.03ms GtG / 360 quadros/s",
    price: 3299.00,
    oldPrice: 3899.00,
    rating: 5.0,
    reviewsCount: 94,
    badge: "Nível Torneio",
    image: "assets/img/monitor-360hz.jpg",
    shortDesc: "Monitor esports de 24.5 polegadas com taxa de atualização de 360Hz e tempo de resposta de 0.03ms para zero motion blur.",
    fullDesc: "A velocidade dos seus reflexos depende do quão cedo você vê a informação na tela. Com 360Hz reais e painel de altíssima velocidade, alvos em movimento rápido permanecem nítidos como se estivessem parados, facilitando flicks e tracking em altíssima velocidade.",
    skillBenefits: [
      "Atualização a cada 2.77ms reduz drasticamente o atraso entre o quadro renderizado pela GPU e seus olhos.",
      "Tamanho padrão de torneio (24.5\") mantém toda a HUD e bordas no seu campo de visão periférico.",
      "Base compacta e angulada permite posicionar o teclado inclinado como nos palcos profissionais."
    ],
    specs: {
      "Tela": "24.5\" Full HD (1920x1080) Antirreflexo",
      "Taxa de Atualização": "360Hz Nativos",
      "Tempo de Resposta": "0.03ms (GtG) sem ghosting",
      "Sincronização": "G-Sync Compatible & FreeSync Premium",
      "Ergonomia": "Altura, rotação pivot, giro e inclinação",
      "Portas": "2x DisplayPort 1.4 + 2x HDMI 2.1"
    },
    variants: ["24.5\" 360Hz Pro"]
  }
];

const CATEGORIES = [
  { id: "todos", label: "Todos os Periféricos" },
  { id: "mouses", label: "Mouses" },
  { id: "teclados", label: "Teclados" },
  { id: "audio", label: "Áudio & Headsets" },
  { id: "mousepads", label: "Mousepads" },
  { id: "controles", label: "Controles" },
  { id: "monitores", label: "Monitores" }
];
