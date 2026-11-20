/* ATENA — camada de serviços (regras: componentes nunca chamam o SDK direto) */
import pb from '@/lib/pocketbase/client'
import { XP } from '@/lib/gamification'
import type { Modulo } from '@/data/trilhas'

export type Progress = {
  id: string
  user_id: string
  module_slug: string
  status: 'em_andamento' | 'concluido'
  score?: number
  attempts?: number
  completed_at?: string
}

export const getMeuProgresso = () =>
  pb
    .collection('progress')
    .getFullList({ filter: pb.filter('user_id = {:u}', { u: pb.authStore.record?.id }) })

export const getProgressoDe = (userId: string) =>
  pb.collection('progress').getFullList({ filter: pb.filter('user_id = {:u}', { u: userId }) })

export const getTodosProgresso = () => pb.collection('progress').getFullList({ sort: '-updated' })

export const getMeuXP = async () => {
  const eventos = await pb.collection('xp_events').getFullList({
    filter: pb.filter('user_id = {:u}', { u: pb.authStore.record?.id }),
  })
  return eventos.reduce((s, e) => s + (e.pontos || 0), 0)
}

export const getTodosXP = async () => {
  const eventos = await pb.collection('xp_events').getFullList()
  const porUser: Record<string, number> = {}
  for (const e of eventos) porUser[e.user_id] = (porUser[e.user_id] || 0) + (e.pontos || 0)
  return porUser
}

export const getMinhasMedalhas = () =>
  pb
    .collection('medals')
    .getFullList({ filter: pb.filter('user_id = {:u}', { u: pb.authStore.record?.id }) })

export const getTodasMedalhas = () => pb.collection('medals').getFullList()

const darXP = (pontos: number, tipo: string, descricao: string) =>
  pb.collection('xp_events').create({
    user_id: pb.authStore.record?.id,
    pontos,
    tipo,
    descricao,
  })

const darMedalhaSeNaoTem = async (medalha: string) => {
  try {
    await pb
      .collection('medals')
      .getFirstListItem(
        pb.filter('user_id = {:u} && medalha = {:m}', { u: pb.authStore.record?.id, m: medalha }),
      )
  } catch {
    await pb.collection('medals').create({ user_id: pb.authStore.record?.id, medalha })
  }
}

/* Upsert de progresso do módulo */
export const upsertProgresso = async (moduleSlug: string, dados: Partial<Progress>) => {
  try {
    const rec = await pb
      .collection('progress')
      .getFirstListItem(
        pb.filter('user_id = {:u} && module_slug = {:m}', {
          u: pb.authStore.record?.id,
          m: moduleSlug,
        }),
      )
    return await pb.collection('progress').update(rec.id, dados)
  } catch {
    return await pb.collection('progress').create({
      user_id: pb.authStore.record?.id,
      module_slug: moduleSlug,
      ...dados,
    })
  }
}

/* Concluir módulo (XP uma vez só — status já concluído não paga de novo) */
export const concluirModulo = async (modulo: Modulo) => {
  const ja = await pb
    .collection('progress')
    .getFullList({
      filter: pb.filter('user_id = {:u} && module_slug = {:m}', {
        u: pb.authStore.record?.id,
        m: modulo.slug,
      }),
    })
  const rec = ja[0]
  if (rec?.status === 'concluido') return rec
  await upsertProgresso(modulo.slug, {
    status: 'concluido',
    completed_at: new Date().toISOString(),
  })
  await darXP(modulo.xp || XP.modulo, 'modulo', `Módulo concluído: ${modulo.titulo}`)
  await darMedalhaSeNaoTem('primeira_chama')
  return null
}

/* Registrar tentativa de quiz; devolve se foi aprovado */
export const registrarQuiz = async (moduleSlug: string, score: number, aprovacao: number) => {
  const ja = await pb
    .collection('progress')
    .getFullList({
      filter: pb.filter('user_id = {:u} && module_slug = {:m}', {
        u: pb.authStore.record?.id,
        m: moduleSlug,
      }),
    })
  const anterior = ja[0]
  const attempts = (anterior?.attempts || 0) + 1
  const aprovado = score >= aprovacao
  const primeiraTentativa = attempts === 1

  await upsertProgresso(moduleSlug, {
    status: aprovado ? 'concluido' : 'em_andamento',
    score,
    attempts,
    completed_at: aprovado ? new Date().toISOString() : undefined,
  })

  if (aprovado) {
    await darXP(
      primeiraTentativa ? XP.quizPrimeiraTentativa : XP.quizAprovado,
      'quiz',
      `Avaliação: ${score}%`,
    )
    if (primeiraTentativa) await darMedalhaSeNaoTem('de_primeira')
    if (score === 100) await darMedalhaSeNaoTem('zero_erro')
  }
  return { aprovado, attempts }
}

/* Verificar e fechar a trilha (certificado + XP bônus) */
export const verificarTrilhaCompleta = async (role: string, slugs: string[]) => {
  const meu = await getMeuProgresso()
  const concluidos = new Set(meu.filter((p) => p.status === 'concluido').map((p) => p.module_slug))
  const falta = slugs.filter((s) => !concluidos.has(s))
  if (falta.length > 0) return { completa: false, falta }

  // medalha de módulos todos concluídos
  await darMedalhaSeNaoTem('carga_completa')

  // certificado (único por trilha)
  try {
    await pb
      .collection('certificates')
      .getFirstListItem(
        pb.filter('user_id = {:u} && trilha = {:t}', { u: pb.authStore.record?.id, t: role }),
      )
  } catch {
    await pb.collection('certificates').create({
      user_id: pb.authStore.record?.id,
      trilha: role,
      emitted_at: new Date().toISOString(),
    })
    await darXP(XP.trilhaCompleta, 'trilha', 'Trilha completa — certificado emitido')
    await darMedalhaSeNaoTem('referencia_loja')
  }
  return { completa: true, falta: [] }
}

/* Caderno */
export const getNota = (moduleSlug: string) =>
  pb
    .collection('notes')
    .getFirstListItem(
      pb.filter('user_id = {:u} && module_slug = {:m}', {
        u: pb.authStore.record?.id,
        m: moduleSlug,
      }),
    )

export const salvarNota = async (moduleSlug: string, texto: string) => {
  try {
    const rec = await getNota(moduleSlug)
    await pb.collection('notes').update(rec.id, { texto })
  } catch {
    await pb
      .collection('notes')
      .create({ user_id: pb.authStore.record?.id, module_slug: moduleSlug, texto })
  }
}

/* Jogos */
export const registrarJogo = async (acertos: number, total: number) => {
  const pontos = acertos * XP.jogoPorAcerto
  await pb.collection('game_scores').create({
    user_id: pb.authStore.record?.id,
    jogo: 'relampago',
    acertos,
    pontos,
  })
  if (pontos > 0) await darXP(pontos, 'jogo', `Quiz Relâmpago: ${acertos}/${total}`)
  if (acertos >= 10) await darMedalhaSeNaoTem('mestre_relampago')
  return pontos
}

export const getMelhoresJogos = () =>
  pb.collection('game_scores').getFullList({ sort: '-pontos', perPage: 100 })

/* Certificados */
export const getMeusCertificados = () =>
  pb
    .collection('certificates')
    .getFullList({ filter: pb.filter('user_id = {:u}', { u: pb.authStore.record?.id }) })

export const getTodosCertificados = () => pb.collection('certificates').getFullList()

/* Usuários (para ranking e painel) */
export const getUsers = () => pb.collection('users').getFullList({ sort: 'name' })

export const trocarSenha = async (senhaAtual: string, nova: string) => {
  await pb.collection('users').authWithPassword(pb.authStore.record?.email || '', senhaAtual)
  await pb.collection('users').update(pb.authStore.record?.id || '', {
    password: nova,
    passwordConfirm: nova,
  })
}
