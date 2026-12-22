// ─────────────────────────────────────────────────────────────────────────────
// POSTS DO BLOG.
// FOTO: public/blog/<slug>.jpg  (sem foto → fallback autoral com a `cor`)
//
// CORPO: cada item do array `corpo` é um parágrafo (string), um subtítulo
// (objeto { h2: '...' }), uma lista ({ lista: ['item', ...] }), uma lista de
// links ({ listaLinks: [{ texto, href }] }) ou um bloco de festas
// ({ festas: ['slug-do-evento', ...] }). O template renderiza string como <p>,
// { h2 } como <h2>, { lista } como <ul>, { listaLinks } como <ul> de <a> e
// { festas } como cards de festa (FestaCard, puxando os dados de eventos.ts).
// ─────────────────────────────────────────────────────────────────────────────

// Bloco do corpo do artigo: texto, subtítulo, lista, lista de links ou festas.
// `festas` recebe slugs de eventos.ts; slug inexistente é ignorado (não renderiza).
export type BlocoCorpo =
  | string
  | { h2: string }
  | { lista: string[] }
  | { listaLinks: { texto: string; href: string }[] }
  | { festas: string[] };

export interface Post {
  slug: string;
  titulo: string; // usado na tag <title> (SEO) e no card do blog
  tituloHero?: string; // opcional: título curto exibido no hero (<h1>); cai em `titulo` se ausente
  resumo: string;
  categoria: string; // Guia | Cena | Dicas | Bastidores
  autor?: string; // opcional: byline. Vazio/ausente → não exibe autor (nem no card nem no schema, que cai na Organização TicketHubh)
  dataISO: string;
  dataLabel: string;
  tempoLeitura: number; // minutos
  imagem: string;
  cor: string;
  destaque?: boolean; // um post em destaque no topo
  corpo: BlocoCorpo[]; // parágrafos, subtítulos e listas do artigo
  ctaTexto?: string; // opcional: rótulo do botão de ação no fim do post
  ctaLink?: string; // opcional: destino do botão (ex.: /eventos/<slug> ou wa.link)
  faq?: { pergunta: string; resposta: string }[]; // opcional: perguntas frequentes (accordion <details> no fim do post; HTML semântico, sem FAQPage schema, igual ao de Produtoras)
}

export const posts: Post[] = [
  {
    slug: 'reveillon-bh-open-bar',
    titulo: 'Réveillon open bar em BH: o que está incluso e quanto custa', // usado na tag <title> (SEO) e no card
    tituloHero: 'Réveillon open bar em BH',
    resumo:
      'Réveillon open bar em BH na virada de 2027: o que está incluso no Night e no Raro, como funciona o preço por lote e como garantir o seu com desconto.',
    categoria: 'Guia',
    dataISO: '2026-12-22',
    dataLabel: '22 DEZ 2026',
    tempoLeitura: 4,
    imagem: '/blog/CapaReveillonopenbar.webp', // capa própria do post (1672x941, ~133 KB; hero + OG)
    cor: '#c9a227', // dourado da virada, igual ao tema de Réveillon do blog
    corpo: [
      'Belo Horizonte tem dois réveillons open bar para a virada de 2027, os dois no dia 31 de dezembro e para maiores de 18 anos. Abaixo, as informações gerais de cada festa e tudo o que está incluso no ingresso.',

      { h2: 'Réveillon do Night 2027' },
      'O Réveillon do Night é no Night Market, no Estoril, a 1.070 metros de altitude, com vista de BH. É uma festa de eletrônica em três espaços simultâneos, com open bar e open food premium inclusos no ingresso.',
      'Informações gerais:',
      {
        lista: [
          'Data: 31 de dezembro de 2026, quinta-feira.',
          'Abertura: 22h.',
          'Local: Night Market, Rua Wilson Rocha Lima, 137, Estoril, Belo Horizonte.',
          'Idade: 18 anos.',
        ],
      },
      'O que está incluso no ingresso:',
      {
        lista: [
          'Full open bar.',
          'Open food premium.',
          'Três espaços simultâneos, com atrações ao longo da noite.',
          'Vista de BH a 1.070 metros de altitude.',
        ],
      },
      {
        festas: ['reveillon-do-night-2027'],
      },

      { h2: 'Réveillon do Raro 2027' },
      'O Réveillon do Raro é no Expominas, na Gameleira, em espaço coberto, das 22h às 6h. São oito horas de festa, então se chover a virada segue igual. É uma festa com line-up variado, do pagode ao eletrônico, com open bar premium e open food inclusos no ingresso.',
      'Informações gerais:',
      {
        lista: [
          'Data: 31 de dezembro de 2026, quinta-feira.',
          'Horário: das 22h às 6h, oito horas de festa.',
          'Local: Expominas, Avenida Amazonas, 6200, Gameleira, Belo Horizonte.',
          'Idade: 18 anos, com documento oficial com foto na entrada.',
          'Espaço coberto.',
        ],
      },
      'O que está incluso no ingresso:',
      {
        lista: [
          'Full open bar premium: Spaten, Jameson, Beefeater, Absolut, Red Bull, Campari, Aperol e Coca-Cola.',
          'Full open food das 23h às 3h: massa farfalle, hambúrguer e batata frita.',
          'Line-up de cinco atrações, de cinco estilos: Fred Freitas, Greg & Gont, Hott, Lucas & Vitor e Stoll.',
        ],
      },
      {
        festas: ['reveillon-do-raro-2027'],
      },
    ],
    faq: [
      {
        pergunta: 'Onde fica cada réveillon?',
        resposta:
          'O Réveillon do Night é no Night Market, na Rua Wilson Rocha Lima, 137, no Estoril, em Belo Horizonte. O Réveillon do Raro é no Expominas, na Avenida Amazonas, 6200, na Gameleira, também em BH.',
      },
      {
        pergunta: 'O que está incluso no ingresso de cada um?',
        resposta:
          'Nos dois, open bar e open food. No Raro, o open bar premium tem marcas como Spaten, Jameson, Beefeater, Absolut e Red Bull, com open food das 23h às 3h e line-up de cinco atrações, do pagode ao eletrônico. No Night, o ingresso inclui full open bar e open food premium, três espaços simultâneos e vista de BH a 1.070 metros.',
      },
      {
        pergunta: 'Quanto custa o réveillon open bar em BH?',
        resposta:
          'O valor varia por lote e sobe conforme a virada se aproxima, então o preço atual fica na página de cada evento. Como open bar e open food já estão no ingresso, você não paga bebida nem comida à parte durante a virada.',
      },
      {
        pergunta: 'Precisa de documento para entrar?',
        resposta:
          'As duas festas são para maiores de 18 anos. No Réveillon do Raro, a entrada é só com documento oficial com foto. Leve um documento com foto.',
      },
    ],
  },
  {
    slug: 'festas-carnaval-2027-bh',
    titulo: 'Festas de Carnaval 2027 em BH: a programação confirmada', // usado na tag <title> (SEO) e no card
    tituloHero: 'Festas de Carnaval 2027 em BH',
    resumo:
      'As festas de Carnaval 2027 confirmadas em Belo Horizonte: Mixed by Mixed, Mineirinha, Esbórnia e Arca de Noé. Veja a programação e garanta desconto.',
    categoria: 'Guia',
    dataISO: '2026-11-20',
    dataLabel: '20 NOV 2026',
    tempoLeitura: 3,
    imagem: '/blog/carnaval-2027-bh.webp', // adicionar a imagem; sem o arquivo, cai no poster da `cor`
    cor: '#c026d3',
    corpo: [
      'O Carnaval 2027 cai em fevereiro, e Belo Horizonte já tem festa confirmada. A TicketHubh reuniu aqui a programação fechada até agora: as festas, as produtoras por trás de cada uma e como garantir o seu lugar com desconto. A data e o local de cada festa ficam na página dela, preenchidos assim que forem divulgados.',

      { h2: 'As festas confirmadas até agora' },
      'Até o momento, são quatro festas confirmadas para o Carnaval 2027 em BH, de duas produtoras da cidade: a Raro, com três edições, e a NaSala, com a Arca de Noé.',

      { h2: 'As três festas da Raro' },
      'A Raro é um dos selos de festa mais conhecidos de Belo Horizonte, especializado em festas temáticas com atrações nacionais. O line-up passa por pagode, funk e música eletrônica, dependendo da edição. As festas da Raro são itinerantes: o local muda a cada data, então confirme sempre o endereço no link oficial de cada festa.',
      'No Carnaval 2027, a Raro confirmou três festas. A data e o local de cada uma ficam na página da festa:',
      {
        festas: ['mixed-by-mixed', 'mineirinha', 'esbornia'],
      },

      { h2: 'Arca de Noé, da NaSala' },
      'A Arca de Noé é a festa da NaSala para o Carnaval: o bloco que virou festa, conhecido pelo clima de fantasia. Como as festas da NaSala não têm endereço fixo, a data e o local ficam na página da festa:',
      {
        festas: ['arca-de-noe'],
      },

      { h2: 'Como garantir o seu lugar com desconto' },
      'Na porta, você paga o valor cheio. Entrando no grupo da TicketHubh, você recebe as datas e os locais assim que saem e garante o ingresso com desconto.',
      'É a vantagem de quem se planeja: a programação de Carnaval muda rápido, e quem está no grupo fica sabendo de cada data e de cada oferta em primeira mão.',

      'Entre no grupo pelo botão abaixo para receber as datas das festas de Carnaval 2027 e garantir o seu desconto.',
    ],
    ctaTexto: 'Entrar no grupo e garantir desconto no Carnaval',
    ctaLink: 'https://chat.whatsapp.com/EGrwvkC1N8WJyfp9Rsb8LM',
  },
  {
    slug: 'rio-california-festa-sunset-bh',
    titulo: 'Rio Califórnia: a festa sunset de domingo em BH',
    resumo:
      'A festa sunset de domingo em BH, no rooftop do Night Market: eletrônica do fim de tarde à noite, e como a lista garante entrada com desconto.',
    categoria: 'Cena',
    autor: 'Redação TicketHubh',
    dataISO: '2026-10-11',
    dataLabel: '11 OUT 2026',
    tempoLeitura: 3,
    imagem: '/blog/CapaPostRio.webp',
    cor: '#e0592b',
    destaque: true,
    corpo: [
      'A Rio Califórnia é a festa sunset de domingo da TicketHubh em Belo Horizonte: eletrônica no rooftop do Night Market, a partir das 15h, para maiores de 18 anos. A ideia é simples: chegar com o sol ainda alto e deixar a música crescer junto com o pôr do sol.',

      { h2: 'O que é uma festa sunset' },
      'Sunset é a festa que começa de dia e vira a noite com você dentro. No início, o som fica baixo, quase de fundo, e a pista enche sem pressa: ninguém dança ainda, todo mundo só se acomoda com o copo na mão.',
      'Conforme a tarde cai, o grave aumenta e a conversa diminui. Aí chega a hora: o sol desce, a luz fica dourada e, sem ninguém combinar, todo mundo vira para o mesmo lado. Esse é o sunset, e é de onde vem o nome da festa.',

      { h2: 'Onde e quando acontece' },
      'A Rio Califórnia acontece no Night Market, na Rua Wilson Rocha Lima, 137, em Belo Horizonte. É aos domingos, a partir das 15h, para maiores de 18 anos.',
      'Não é um evento único: é uma série que volta ao Night Market a cada edição. Se você perdeu uma, a próxima está a caminho.',

      { h2: 'Por que domingo e por que começar às 15h' },
      'Começar cedo tem motivo. Você aproveita o fim de tarde inteiro, vive o sunset na hora certa e volta para casa sem trocar o domingo por uma segunda-feira arrastada.',
      'É o rolê para quem quer dançar eletrônica de verdade sem perder o dia seguinte: chega no claro, fica até a cidade acender lá embaixo e dorme no seu horário.',

      { h2: 'Como entrar na lista' },
      'Na porta, você paga o valor cheio. Entrando na lista antes, você garante entrada com desconto. É a vantagem de quem se planeja em vez de decidir em cima da hora.',
      'Por isso vale colocar o nome na lista com antecedência. Quanto antes você garante, mais tranquilo chega no domingo.',

      'Veja a data da próxima edição da Rio Califórnia e garanta seu nome na lista pelo botão abaixo.',
    ],
    ctaTexto: 'Ver a próxima edição e entrar na lista',
    ctaLink: '/eventos/rio-california',
  },
  {
    slug: 'comemorar-aniversario-em-bh',
    titulo: 'Comemore seu aniversário: entrada grátis e até R$ 500 em consumação', // "R$ 500" usa espaço inseparável (U+00A0) para não quebrar entre linhas
    resumo:
      'Junte a galera e comemore seu aniversário em BH: entrada grátis, até R$ 500 em consumação e desconto para os convidados.',
    categoria: 'Dicas',
    dataISO: '2026-10-11',
    dataLabel: '11 OUT 2026',
    tempoLeitura: 3,
    imagem: '/blog/CapaAniversario.webp',
    cor: '#d6336c',
    corpo: [
      'Seu aniversário é uma vez por ano, e a vontade quase sempre é a mesma: juntar a galera toda no mesmo lugar, sem complicação. O problema costuma ser a logística: mesa que não cabe todo mundo, lugar que fecha cedo, conta para dividir no fim.',
      'Tem um jeito mais simples. Dá para comemorar seu aniversário com a TicketHubh numa festa que já vai acontecer, e ainda garantir benefícios para você e para o seu grupo.',

      { h2: 'Por que comemorar numa festa' },
      'A diferença está na energia. Num restaurante ou num bar, a noite depende de vocês animarem a mesa. Numa festa, o clima já está pronto quando você chega: música alta, pista cheia, gente a fim de curtir. Você entra num rolê que já está rolando, em vez de montar um do zero.',
      'E a comemoração não acaba cedo por causa do lugar. Enquanto o bar baixa a grade, a festa ainda está esquentando, e o seu aniversário vira a noite que a galera vai lembrar depois.',

      { h2: 'O que você ganha' },
      'Comemorando seu aniversário com a gente, você e a galera garantem:',
      {
        lista: [
          'Entrada grátis: você entra comemorando, sem pagar na porta.',
          'Até R$ 500 em consumação, dependendo do evento.',
          'Um link com desconto para os convidados: cada um garante o próprio ingresso sem pagar o valor cheio.',
        ],
      },
      'O link com desconto resolve a parte mais chata de qualquer comemoração: a grana. Em vez de você bancar todo mundo ou sair cobrando um por um, cada convidado garante o lugar dele no tempo dele, sem vaquinha e sem ninguém ficando de fora na última hora. Você é o aniversariante, não o tesoureiro do rolê.',
      'Os detalhes exatos a gente acerta rapidinho no WhatsApp: qual festa, quantas pessoas e como cada benefício funciona. Tudo isso muda conforme a data e o evento da sua semana.',

      { h2: 'Como funciona, do primeiro WhatsApp até o dia' },
      'Começa com uma mensagem. Você chama a gente no WhatsApp com a data do seu aniversário, e a gente te mostra quais festas têm por perto naquela semana, porque a programação muda e a melhor opção depende de quando você faz anos.',
      'Escolhida a festa, a gente acerta os benefícios do seu grupo e te passa o link com desconto. Você compartilha com a galera, cada um garante o ingresso no seu tempo, e no dia é só chegar e comemorar.',

      'Aniversário bom é o que junta as pessoas certas num lugar com a energia no ponto. Se a sua data está chegando, chama a gente e garanta os benefícios pelo botão abaixo. Quanto antes, mais fácil encaixar na festa que você quer.',
    ],
    ctaTexto: 'Comemorar meu aniversário no WhatsApp',
    ctaLink: 'https://wa.link/aaoyj1',
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
