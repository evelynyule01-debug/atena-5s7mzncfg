/* ATENA — motor de gamificação: XP, níveis e medalhas */

export const LEVELS = [
  { nome: 'Faísca', min: 0, emoji: '✨' },
  { nome: 'Carga', min: 150, emoji: '🔋' },
  { nome: 'Partida', min: 400, emoji: '🚗' },
  { nome: 'Alta Performance', min: 800, emoji: '⚡' },
  { nome: 'Referência da Loja', min: 1500, emoji: '🏆' },
]

export const nivelDe = (xp: number) => {
  let atual = LEVELS[0]
  for (const l of LEVELS) if (xp >= l.min) atual = l
  return atual
}

export const proximoNivel = (xp: number) => LEVELS.find((l) => l.min > xp) || null

export const XP = {
  modulo: 10,
  quizPrimeiraTentativa: 20,
  quizAprovado: 10,
  trilhaCompleta: 50,
  jogoPorAcerto: 2,
}

export type MedalhaDef = { slug: string; nome: string; emoji: string; descricao: string }

export const MEDALHAS: MedalhaDef[] = [
  {
    slug: 'primeira_chama',
    nome: 'Primeira Chama',
    emoji: '🔥',
    descricao: 'Concluiu o primeiro módulo da trilha',
  },
  {
    slug: 'de_primeira',
    nome: 'De Primeira',
    emoji: '🎯',
    descricao: 'Passou na avaliação na primeira tentativa',
  },
  { slug: 'zero_erro', nome: 'Zero Erro', emoji: '💯', descricao: 'Acertou 100% de uma avaliação' },
  {
    slug: 'carga_completa',
    nome: 'Carga Completa',
    emoji: '🔋',
    descricao: 'Concluiu todos os módulos da trilha',
  },
  {
    slug: 'mestre_relampago',
    nome: 'Mestre Relâmpago',
    emoji: '⚡',
    descricao: '10+ acertos no Quiz Relâmpago',
  },
  {
    slug: 'referencia_loja',
    nome: 'Referência da Loja',
    emoji: '🏆',
    descricao: 'Trilha completa com certificado emitido',
  },
]

export const medalhaDef = (slug: string) => MEDALHAS.find((m) => m.slug === slug)

export const ROLE_LABEL: Record<string, string> = {
  vendedor: 'Vendedor',
  tecnico: 'Técnico / Garantia',
  entregador: 'Entregador',
  caixa: 'Caixa / Administrativo',
  estoque: 'Estoque',
  gerencia: 'Gerência',
}

export const ROLE_EMOJI: Record<string, string> = {
  vendedor: '🤝',
  tecnico: '🔧',
  entregador: '🛵',
  caixa: '💳',
  estoque: '📦',
  gerencia: '👑',
}
