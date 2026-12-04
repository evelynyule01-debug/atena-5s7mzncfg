/* ATENA — Painel da Gerência: quem estudou o quê (evidência NR1 + funcionário do mês) */
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import {
  getUsers,
  getTodosProgresso,
  getTodosXP,
  getTodosCertificados,
  getTodasMedalhas,
} from '@/services/atena'
import { trilhaDo } from '@/data/trilhas'
import { ROLE_LABEL, ROLE_EMOJI, nivelDe } from '@/lib/gamification'
import { LayoutDashboard, Award, Medal, TrendingUp } from 'lucide-react'

export default function Painel() {
  const { me } = useAuth()
  const [users, setUsers] = useState<any[]>([])
  const [progresso, setProgresso] = useState<any[]>([])
  const [xp, setXp] = useState<Record<string, number>>({})
  const [certs, setCerts] = useState<any[]>([])
  const [medalhas, setMedalhas] = useState<any[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [u, p, x, c, m] = await Promise.all([
          getUsers(),
          getTodosProgresso(),
          getTodosXP(),
          getTodosCertificados(),
          getTodasMedalhas(),
        ])
        setUsers(u)
        setProgresso(p)
        setXp(x)
        setCerts(c)
        setMedalhas(m)
      } catch {
        /* silencioso: painel carrega o que houver */
      } finally {
        setCarregando(false)
      }
    }
    load()
  }, [])

  if (me?.role !== 'gerencia') {
    return (
      <div className="mx-auto max-w-md pt-10 text-center">
        <p className="font-bold text-foreground">Área exclusiva da gerência.</p>
      </div>
    )
  }

  const nomeDe = (id: string) => users.find((u) => u.id === id)?.name || 'Colaborador'
  const roleDe = (id: string) => users.find((u) => u.id === id)?.role || 'vendedor'

  // Map usuário -> registros de progresso, montado uma única vez
  const progressoPorUsuario = new Map<string, any[]>()
  for (const p of progresso) {
    const lista = progressoPorUsuario.get(p.user_id)
    if (lista) lista.push(p)
    else progressoPorUsuario.set(p.user_id, [p])
  }

  const resumo = users.map((u) => {
    const trilha = trilhaDo(u.role || 'vendedor')
    const meus = progressoPorUsuario.get(u.id) || []
    const concluidos = meus.filter((p) => p.status === 'concluido').length
    const temCert = certs.some((c) => c.user_id === u.id)
    const minhasMed = medalhas.filter((m) => m.user_id === u.id).length
    return {
      id: u.id,
      nome: u.name || ROLE_LABEL[u.role] || u.email,
      role: u.role,
      concluidos,
      total: trilha.modulos.length,
      pct: trilha.modulos.length ? Math.round((concluidos / trilha.modulos.length) * 100) : 0,
      xp: xp[u.id] || 0,
      nivel: nivelDe(xp[u.id] || 0),
      temCert,
      medalhas: minhasMed,
    }
  })

  // Destaque do mês: maior XP (critério de estudo p/ funcionário do mês)
  const destaque = [...resumo].sort((a, b) => b.xp - a.xp)[0]

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <LayoutDashboard size={24} className="text-brand-orange" /> Painel da Gerência
        </h1>
        <p className="mt-1 text-sm text-white/70">
          Quem estudou, quanto completou e o que serve de evidência NR1 — os estudos alimentam o
          funcionário do mês.
        </p>
      </div>

      {/* Destaque */}
      {destaque && destaque.xp > 0 && (
        <div className="flex items-center gap-4 rounded-xl border-2 border-brand-orange/40 bg-card p-5">
          <span className="text-4xl">🌟</span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-brand-orange">
              Destaque de estudos do mês
            </p>
            <p className="text-lg font-black text-foreground">
              {destaque.nome} · {destaque.xp} XP · {destaque.nivel.emoji} {destaque.nivel.nome}
            </p>
            <p className="text-xs text-muted-foreground">Trilha {destaque.pct}% concluída</p>
          </div>
        </div>
      )}

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
            <TrendingUp size={14} className="text-brand-orange" /> XP da equipe
          </p>
          <p className="mt-1 text-3xl font-black text-foreground">
            {Object.values(xp).reduce((a, b) => a + b, 0)}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
            <Award size={14} className="text-brand-orange" /> Certificados
          </p>
          <p className="mt-1 text-3xl font-black text-foreground">{certs.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground">
            <Medal size={14} className="text-brand-orange" /> Medalhas
          </p>
          <p className="mt-1 text-3xl font-black text-foreground">{medalhas.length}</p>
        </div>
      </div>

      {/* Tabela por colaborador */}
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs font-bold uppercase text-muted-foreground">
              <th className="p-4">Colaborador</th>
              <th className="p-4">Função</th>
              <th className="p-4">Trilha</th>
              <th className="p-4">Nível</th>
              <th className="p-4">XP</th>
              <th className="p-4">Certificado</th>
            </tr>
          </thead>
          <tbody>
            {resumo.map((r) => (
              <tr key={r.id} className="border-b border-border/60 last:border-0">
                <td className="p-4 font-semibold text-foreground">{r.nome}</td>
                <td className="p-4 text-muted-foreground">
                  {ROLE_EMOJI[r.role]} {ROLE_LABEL[r.role]}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                      <div className="accent-bar h-full" style={{ width: `${r.pct}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {r.concluidos}/{r.total}
                    </span>
                  </div>
                </td>
                <td className="p-4 text-muted-foreground">
                  {r.nivel.emoji} {r.nivel.nome}
                </td>
                <td className="p-4 font-black text-brand-orange">{r.xp}</td>
                <td className="p-4">{r.temCert ? '✅' : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
