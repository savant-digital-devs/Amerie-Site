import type { ReactNode } from 'react'

/*
 * ⚠️ CONTEÚDO MOCK
 * Campos marcados com `// MOCK` foram preenchidos para montar o layout e
 * PRECISAM ser validados pela Amerie antes de publicar. Os únicos dados reais
 * são os que já existiam: nome, cardContent, complementoTitulo/Texto e o
 * +860% do CNA. Imagens em /public/cases/<slug>/ são mockups SVG gerados —
 * substitua pelos criativos reais mantendo os mesmos nomes de arquivo.
 *
 * Resultados com `ilustrativo: true` aparecem com asterisco e uma nota
 * "números ilustrativos" na página, para nada inventado ir ao ar como real.
 */

export interface CaseResult {
  valor: string
  label: string
  /** número ainda não confirmado pelo cliente — exibido com asterisco + nota */
  ilustrativo?: boolean
}

export interface CaseImage {
  src: string
  alt: string
}

export interface CaseTestimonial {
  texto: string
  autor: string
  cargo: string
}

export interface CaseStudy {
  slug: string
  nome: string
  /** trecho curto exibido no hover do card, na listagem — **texto** vira <strong> */
  cardContent: string
  /** título do "texto de complemento", exibido na página individual do case */
  complementoTitulo: string
  /** corpo do "texto de complemento", exibido na página individual do case */
  complementoTexto: string
  /** cor de fundo enquanto a imagem carrega (e fallback se ela faltar) */
  placeholderBg: string
  segmento: string
  servicos: string[]
  periodo: string
  /** imagem vertical (3:4) usada no card da listagem e no hero da página */
  capa: string
  desafio: string
  estrategia: { titulo: string; texto: string }[]
  resultados: CaseResult[]
  galeria: CaseImage[]
  /** só preencher com depoimento REAL e autorizado pelo cliente */
  depoimento?: CaseTestimonial
}

const img = (slug: string, file: string) => `/cases/${slug}/${file}.svg`

export const CASES: CaseStudy[] = [
  {
    slug: 'cna-rio-vermelho',
    nome: 'CNA Rio Vermelho',
    cardContent:
      'A presença estratégica da Amerie na trajetória do CNA Rio Vermelho: antes da inauguração ao sucesso de matrículas da unidade. **+860% de crescimento no Instagram.**',
    complementoTitulo: 'Uma parceria que tem dado muito certo',
    complementoTexto:
      'A CNA Rio Vermelho chegou ao mercado em maio de 2026 como uma franquia nova, sem presença digital prévia e com inauguração marcada para o dia 31 de maio. A Amerie assumiu a operação completa das redes sociais e do tráfego pago desde o zero absoluto.',
    placeholderBg: 'linear-gradient(135deg, #ff2f76 0%, #c2003f 55%, #7a0030 100%)',
    segmento: 'Educação · Escola de idiomas',
    servicos: ['Redes sociais', 'Tráfego pago', 'Estratégia de lançamento'],
    periodo: 'Mai 2026 — atual',
    capa: img('cna-rio-vermelho', 'cover'),
    desafio: // MOCK
      'Abrir uma unidade nova sem nenhuma base digital, com poucas semanas até a inauguração, e transformar atenção em matrículas num bairro com concorrência forte de outras escolas de idiomas.',
    estrategia: [ // MOCK
      {
        titulo: 'Pré-lançamento',
        texto: 'Construção do perfil do zero, com conteúdo de bastidores e contagem regressiva para a inauguração.',
      },
      {
        titulo: 'Tráfego local',
        texto: 'Campanhas segmentadas por raio no Rio Vermelho e bairros vizinhos, com foco em geração de contatos.',
      },
      {
        titulo: 'Conteúdo recorrente',
        texto: 'Calendário editorial com dicas de idioma, rotina da escola e chamadas para matrícula.',
      },
    ],
    resultados: [
      { valor: '+860%', label: 'crescimento no Instagram' },
      { valor: '3,2x', label: 'mais contatos por mês', ilustrativo: true }, // MOCK
      { valor: '45 dias', label: 'do zero à inauguração', ilustrativo: true }, // MOCK
    ],
    galeria: [
      { src: img('cna-rio-vermelho', 'feed'), alt: 'Feed do Instagram do CNA Rio Vermelho' },
      { src: img('cna-rio-vermelho', 'post'), alt: 'Post de campanha de matrícula' },
      { src: img('cna-rio-vermelho', 'stats'), alt: 'Painel de crescimento das redes' },
    ],
  },
  {
    slug: 'tem-dende',
    nome: 'Têm Dendê',
    cardContent:
      'A Têm Dendê conectada à audiência certa no digital através de **conteúdos com a cara e a estratégia da Amerie.**',
    complementoTitulo: 'Estratégia de conteúdo para uma marca baiana em expansão global.',
    complementoTexto:
      'Cuidamos da estratégia de conteúdo orgânico da Têm Dendê (Instagram, LinkedIn e YouTube) acompanhando de perto o momento de internacionalização da produtora, com o mesmo olhar técnico que ela tem por trás das câmeras.',
    placeholderBg: 'linear-gradient(135deg, #0f3d2e 0%, #145036 55%, #0a2a1f 100%)',
    segmento: 'Audiovisual · Produtora',
    servicos: ['Estratégia de conteúdo', 'Redes sociais', 'Copywriting'],
    periodo: '2026 — atual', // MOCK
    capa: img('tem-dende', 'cover'),
    desafio: // MOCK
      'Traduzir para o digital a qualidade técnica de uma produtora que já trabalha para fora do Brasil, falando ao mesmo tempo com o mercado baiano e com clientes internacionais.',
    estrategia: [ // MOCK
      {
        titulo: 'Uma voz, três canais',
        texto: 'Linha editorial única adaptada ao tom de cada rede: bastidores no Instagram, autoridade no LinkedIn e portfólio no YouTube.',
      },
      {
        titulo: 'Bastidores como prova',
        texto: 'Conteúdo que mostra o processo por trás das produções, reforçando técnica e confiança.',
      },
      {
        titulo: 'Narrativa de expansão',
        texto: 'Comunicação acompanhando a internacionalização, sem perder o DNA baiano da marca.',
      },
    ],
    resultados: [
      { valor: '3', label: 'canais com estratégia integrada' },
      { valor: '+70%', label: 'engajamento no LinkedIn', ilustrativo: true }, // MOCK
      { valor: '2x', label: 'frequência de publicação', ilustrativo: true }, // MOCK
    ],
    galeria: [
      { src: img('tem-dende', 'feed'), alt: 'Conteúdos da Têm Dendê nas redes' },
      { src: img('tem-dende', 'post'), alt: 'Post de bastidores de produção' },
      { src: img('tem-dende', 'stats'), alt: 'Painel de desempenho de conteúdo' },
    ],
  },
  {
    slug: 'capelinha',
    nome: 'Capelinha',
    cardContent:
      'A Capelinha entrega o sabor. A Amerie garante que **o público sinta só de olhar a tela.**',
    complementoTitulo: 'Uma marca que refresca o dia a dia soteropolitano.',
    complementoTexto:
      'Com conteúdo orgânico que dá visibilidade aos sabores e campanhas da marca, mantendo viva, no digital, a mesma tradição que ela já tem nas ruas de Salvador.',
    placeholderBg: 'linear-gradient(135deg, #ff8a00 0%, #ff8a00 50%, #1f6fb2 50%, #14507f 100%)',
    segmento: 'Alimentação · Sorvetes e picolés', // MOCK
    servicos: ['Redes sociais', 'Direção criativa', 'Campanhas sazonais'],
    periodo: '2026 — atual', // MOCK
    capa: img('capelinha', 'cover'),
    desafio: // MOCK
      'Levar para o digital uma marca tradicional, conhecida nas ruas de Salvador, fazendo o público sentir vontade do produto só pela tela.',
    estrategia: [ // MOCK
      {
        titulo: 'Sabor em primeiro plano',
        texto: 'Direção de arte focada em textura, cor e frescor dos produtos.',
      },
      {
        titulo: 'Calendário de verão',
        texto: 'Campanhas puxadas por datas e estações, com lançamentos de sabores em destaque.',
      },
      {
        titulo: 'Tradição local',
        texto: 'Conteúdo que valoriza a presença da marca no cotidiano soteropolitano.',
      },
    ],
    resultados: [
      { valor: '+120%', label: 'alcance médio por post', ilustrativo: true }, // MOCK
      { valor: '+35%', label: 'novos seguidores no verão', ilustrativo: true }, // MOCK
      { valor: '12', label: 'campanhas sazonais', ilustrativo: true }, // MOCK
    ],
    galeria: [
      { src: img('capelinha', 'feed'), alt: 'Feed da Capelinha' },
      { src: img('capelinha', 'post'), alt: 'Post de lançamento de sabor' },
      { src: img('capelinha', 'stats'), alt: 'Painel de alcance das campanhas' },
    ],
  },
]

/** transforma **trecho** em <strong>trecho</strong>, sem precisar de dangerouslySetInnerHTML */
export function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i): ReactNode => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}
