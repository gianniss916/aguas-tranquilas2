/* =========================================================================
   ÁGUAS TRANQUILAS — CONTEÚDO EDITÁVEL
   Sempre que você quiser adicionar uma pregação, frase, foto ou cartinha,
   basta editar este arquivo no GitHub e salvar (Commit)!
   ========================================================================= */

const CONTEUDO = {
  // 1. CONFIGURAÇÕES PESSOAIS
  config: {
    apelidoDela: "meu amor", // Aparece em "Bom dia, meu amor"
    seuWhatsApp: "5541999892803", // Coloque 55 + DDD + número (só números)

    // Cole os links das playlists de vocês no Spotify:
    playlistNossaSpotify: "https://open.spotify.com/playlist/4TxLTfQD9u4Rx3FiW8G200?si=7836781fd50246cd",
    playlistLouvoresSpotify: "https://open.spotify.com/playlist/4TxLTfQD9u4Rx3FiW8G200?si=7836781fd50246cd",
  },

  // 2. BOTÕES RÁPIDOS DE WHATSAPP (Já abrem com a mensagem escrita!)
  mensagensWhatsApp: [
    {
      label: "💛 Só queria ouvir sua voz um pouquinho",
      texto: "Amor, só queria ouvir sua voz um pouquinho 💛",
    },
    {
      label: "🫂 Tô precisando de um abraço hoje",
      texto: "Amor, tô meio cansada hoje e precisando de um abraço seu 🫂",
    },
    {
      label: "☁️ Minha cabeça tá acelerada, pode conversar?",
      texto: "Amor, minha mente tá meio acelerada agora. Quando puder, conversa um pouquinho comigo?",
    },
    {
      label: "🙏 Ora comigo hoje?",
      texto: "Amor, podemos orar juntos hoje? Tô precisando descansar em Deus 🙏",
    },
  ],

  // 3. VERSÍCULOS DO DIA (De toda a Bíblia)
  versiculosDoDia: [
    {
      texto: "Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas. Refrigera a minha alma.",
      ref: "Salmos 23:2-3",
    },
    {
      texto: "Venham a mim, todos os que estão cansados e sobrecarregados, e eu darei descanso a vocês.",
      ref: "Mateus 11:28",
    },
    {
      texto: "Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus. E a paz de Deus guardará o coração e a mente de vocês em Cristo Jesus.",
      ref: "Filipenses 4:6-7",
    },
    {
      texto: "As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas misericórdias não têm fim; renovam-se cada manhã.",
      ref: "Lamentações 3:22-23",
    },
    {
      texto: "Tu guardarás em perfeita paz aquele cujo propósito está firme, porque em ti confia.",
      ref: "Isaías 26:3",
    },
    {
      texto: "Deixo-lhes a paz; a minha paz lhes dou. Não a dou como o mundo a dá. Não se perturbe o seu coração, nem tenham medo.",
      ref: "João 14:27",
    },
    {
      texto: "O Senhor, o seu Deus, está em seu meio, poderoso para salvar. Ele se regozijará em você; com o seu amor a renovará, ele se regozijará em você com brados de alegria.",
      ref: "Sofonias 3:17",
    },
    {
      texto: "Quando a ansiedade já me dominava no íntimo, o teu consolo trouxe alívio à minha alma.",
      ref: "Salmos 94:19",
    },
    {
      texto: "Pois estou convencido de que nem morte nem vida, nem anjos nem demônios, nem o presente nem o futuro poderão nos separar do amor de Deus que está em Cristo Jesus, nosso Senhor.",
      ref: "Romanos 8:38-39",
    },
    {
      texto: "O Senhor é bom, um refúgio em tempos de angústia. Ele protege os que nele confiam.",
      ref: "Naum 1:7",
    },
    {
      texto: "Em paz me deito e logo adormeço, pois só tu, Senhor, me fazes viver em segurança.",
      ref: "Salmos 4:8",
    },
    {
      texto: "A minha graça é suficiente para você, pois o meu poder se aperfeiçoa na fraqueza.",
      ref: "2 Coríntios 12:9",
    },
  ],

  // 4. FRASES DE GRANDES CRISTÃOS (Você pode adicionar ou editar à vontade)
  frasesCristas: [
    {
      texto: "Fizeste-nos para Ti, Senhor, e o nosso coração está inquieto enquanto não descansar em Ti.",
      autor: "Agostinho de Hipona",
    },
    {
      texto: "A ansiedade não esvazia o amanhã das suas tristezas, mas apenas esvazia o hoje da sua força.",
      autor: "Charles H. Spurgeon",
    },
    {
      texto: "A oração é a entrega da nossa ansiedade nas mãos de um Pai que nunca dorme e nunca falha.",
      autor: "Charles H. Spurgeon",
    },
    {
      texto: "Se você olhar para o mundo, ficará aflito. Se olhar para dentro de si, ficará deprimido. Mas se olhar para Cristo, encontrará descanso.",
      autor: "Corrie ten Boom",
    },
    {
      texto: "Não existe poço tão profundo onde o amor de Deus não seja ainda mais profundo.",
      autor: "Corrie ten Boom",
    },
    {
      texto: "O evangelho diz que somos mais pecadores e falhos do que jamais ousamos acreditar, mas, ao mesmo tempo, somos mais amados e aceitos em Jesus Cristo do que jamais ousamos esperar.",
      autor: "Timothy Keller",
    },
    {
      texto: "A paz não é a ausência de problemas, mas a presença viva de Cristo no meio do barco.",
      autor: "Timothy Keller",
    },
    {
      texto: "Deus não nos pede para sermos fortes o tempo todo; Ele nos pede para descansarmos na força dEle.",
      autor: "C. S. Lewis",
    },
    {
      texto: "Há coisas muito, muito melhores adiante do que qualquer coisa que deixamos para trás.",
      autor: "C. S. Lewis",
    },
    {
      texto: "Ore, e deixe Deus se preocupar.",
      autor: "Martinho Lutero",
    },
    {
      texto: "Quando o meu coração está pesado e cheio de temores, não encontro outro remédio senão correr para a Palavra e me lembrar das promessas de Cristo.",
      autor: "Martinho Lutero",
    },
    {
      texto: "Não há nada que aconteça por acaso; tudo está sob o governo sábio e paternal do nosso Deus.",
      autor: "João Calvino",
    },
    {
      texto: "A verdadeira paz de consciência só nasce quando olhamos para fora de nós mesmos e fixamos os olhos na suficiência de Cristo.",
      autor: "João Calvino",
    },
    {
      texto: "Um coração cansado do mundo encontra sua verdadeira casa na presença mansa de Deus.",
      autor: "A. W. Tozer",
    },
  ],

  // 5. PALAVRAS SUAVES PARA O JOGO "CÉU DE LUZ"
  sussurrosCeuDeLuz: [
    "Jesus está com você agora.",
    "Respira devagar, você está segura.",
    "A graça dEle basta para hoje.",
    "O Senhor guia você a águas tranquilas.",
    "Você é profundamente amada.",
    "Não precisa resolver o amanhã hoje.",
    "Descanse no abraço do Pai.",
    "Isso também vai passar, meu amor.",
  ],

  // 6. SENTIMENTOS (Aba Palavra & Fé)
  sentimentos: [
    {
      id: "ansiosa",
      nome: "Ansiosa ☁️",
      titulo: "Quando a mente não para",
      versiculos: [
        {
          texto: "Portanto, não se preocupem com o amanhã, pois o amanhã trará as suas próprias preocupações. Basta a cada dia o seu próprio mal.",
          ref: "Mateus 6:34",
        },
        {
          texto: "Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.",
          ref: "1 Pedro 5:7",
        },
      ],
      frases: [
        {
          texto: "A ansiedade não esvazia o amanhã das suas tristezas, mas apenas esvazia o hoje da sua força.",
          autor: "Charles H. Spurgeon",
        },
      ],
      oracao:
        "Senhor Jesus, minha mente está acelerada, mas Tu és o Príncipe da Paz. Recebe agora tudo o que me preocupa e acalma o meu coração na certeza do Teu cuidado. Amém.",
    },
    {
      id: "cansada",
      nome: "Cansada 🌿",
      titulo: "Para descansar a alma",
      versiculos: [
        {
          texto: "Ele fortalece o cansado e dá grande vigor ao que está sem forças.",
          ref: "Isaías 40:29",
        },
        {
          texto: "Venham a mim, todos os que estão cansados e sobrecarregados, e eu darei descanso a vocês.",
          ref: "Mateus 11:28",
        },
      ],
      frases: [
        {
          texto: "Fizeste-nos para Ti, Senhor, e o nosso coração está inquieto enquanto não descansar em Ti.",
          autor: "Agostinho de Hipona",
        },
      ],
      oracao:
        "Pai, hoje eu não tenho forças, e tudo bem porque a Tua força me sustenta. Me envolve no Teu descanso e renova o meu ânimo com mansidão. Amém.",
    },
    {
      id: "medo",
      nome: "Com medo 🕯️",
      titulo: "Você não caminha sozinha",
      versiculos: [
        {
          texto: "Por isso não tema, pois estou com você; não tenha medo, pois sou o seu Deus. Eu a fortalecerei e a ajudarei; eu a segurarei com a minha mão direita vitoriosa.",
          ref: "Isaías 41:10",
        },
        {
          texto: "Quando eu tiver medo, confiarei em ti.",
          ref: "Salmos 56:3",
        },
      ],
      frases: [
        {
          texto: "Não tenha medo do amanhã, pois Deus já está lá.",
          autor: "Corrie ten Boom",
        },
      ],
      oracao:
        "Senhor, segura a minha mão agora. Afasta todo medo que tenta me paralisar e lembra o meu coração de que nada escapa do Teu amor. Amém.",
    },
    {
      id: "triste",
      nome: "Triste 🌧️",
      titulo: "Deus acolhe cada lágrima",
      versiculos: [
        {
          texto: "O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.",
          ref: "Salmos 34:18",
        },
        {
          texto: "O choro pode persistir uma noite, mas de manhã irrompe a alegria.",
          ref: "Salmos 30:5",
        },
      ],
      frases: [
        {
          texto: "Não existe poço tão profundo onde o amor de Deus não seja ainda mais profundo.",
          autor: "Corrie ten Boom",
        },
      ],
      oracao:
        "Jesus, o Senhor conhece o meu coração mesmo quando eu não consigo explicar o que sinto. Fica bem pertinho de mim hoje e consola a minha alma. Amém.",
    },
    {
      id: "sono",
      nome: "Sem sono 🌙",
      titulo: "Entregando a noite ao Pai",
      versiculos: [
        {
          texto: "Em paz me deito e logo adormeço, pois só tu, Senhor, me fazes viver em segurança.",
          ref: "Salmos 4:8",
        },
        {
          texto: "Aquele que guarda Israel não cochila nem dorme.",
          ref: "Salmos 121:4",
        },
      ],
      frases: [
        {
          texto: "Ore, e deixe Deus se preocupar.",
          autor: "Martinho Lutero",
        },
      ],
      oracao:
        "Pai amado, como Tu nunca dormes, eu posso dormir em paz. Entrega o meu corpo ao descanso e guarda os meus pensamentos nesta noite. Amém.",
    },
    {
      id: "grata",
      nome: "Grata 🌻",
      titulo: "Celebrando a bondade de Deus",
      versiculos: [
        {
          texto: "Deem graças ao Senhor, porque ele é bom. O seu amor dura para sempre!",
          ref: "Salmos 136:1",
        },
        {
          texto: "Toda boa dádiva e todo dom perfeito vêm do alto, descendo do Pai das luzes.",
          ref: "Tiago 1:17",
        },
      ],
      frases: [
        {
          texto: "O coração grato enxerga a mão de Deus até nas pequenas belezas de um dia comum.",
          autor: "Charles H. Spurgeon",
        },
      ],
      oracao:
        "Obrigado, Senhor, pela Tua fidelidade nos dias fáceis e nos dias difíceis. Obrigado por me sustentar e por me amar tanto. Amém.",
    },
  ],

  // 7. PREGAÇÕES (Você pode pôr links do YouTube ou do Spotify!)
  // Para YouTube: tipo: "youtube" e cole qualquer link normal do YouTube.
  // Para Spotify: tipo: "spotify" e cole o link do episódio/pregação.
  pregacoes: [
    {
      titulo: "Como vencer a ansiedade à luz da Bíblia",
      pregador: "Substitua pelo seu link favorito",
      tipo: "youtube",
      url: "https://youtu.be/NFLrGNwUylA?si=oBF1ekpcJSlYPqEh", // <-- Troque pelo link real de uma pregação que vocês amam!
    },
    {
      titulo: "Descansando nas promessas de Cristo",
      pregador: "Episódio no Spotify (Exemplo)",
      tipo: "spotify",
      url: "https://open.spotify.com/episode/30FVFAquloMounODL8f7Rg?si=2315f58146e74668", // <-- Troque pelo link de um episódio do Spotify
    },
  ],

  // 8. SUAS CARTINHAS PARA ELA
  cartinhas: [
    {
      titulo: "Para lembrar hoje",
      emoji: "💌",
      texto:
        "Oi vidinha, eu fiz esse app pra te lembrar que você é amada e que não há de ter medo, Jesus já venceu todas as batalhas de nossa vida, e não há mais do que se preocupar.",
    },
    {
      titulo: "Quando o dia parecer pesado",
      emoji: "🌤️",
      texto:
        "Oi meu amor, se você tá se sentindo mal nesse momento, saiba que Jesus está olhando pra ti bem agora e orando pelo teu bem, é só um momento, vai passar, e um dia as suas lágrimas vão ser enxugadas por Ele próprio, porque não haverá mais motivo para tristeza.",
    },
  ],

  // 9. SEUS ÁUDIOS PARA ELA
  // Suba arquivos .mp3 dentro de uma pasta chamada "audios" no GitHub
  // e coloque o caminho como "./audios/nome-do-arquivo.mp3"
  audios: [
    {
      titulo: "Respira comigo (Exemplo — substitua pelo seu .mp3)",
      descricao: "Quando subir seu arquivo na pasta /audios, ele toca direto aqui!",
      arquivo: "", // Ex: "./audios/acalento.mp3"
    },
  ],

  // 10. FOTOS DE VOCÊS
  fotos: [
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.18 PM.jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.19 PM (1).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.19 PM (2).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.19 PM (3).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.19 PM (4).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.19 PM (5).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.19 PM.jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (1).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (2).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (3).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (4).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (5).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (6).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM (7).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.20 PM.jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.21 PM (1).jpeg", legenda: "" },
    { imagem: "./fotos/WhatsApp Image 2026-12-18 at 11.04.21 PM.jpeg", legenda: "" },
  ],
};
