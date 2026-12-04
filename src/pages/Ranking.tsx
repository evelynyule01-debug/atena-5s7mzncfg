/* ATENA — Ranking completo por função (decisão da proprietária) */
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { getUsers, getTodosXP, getTodosProgresso } from '@/services/atena'
import { trilhaDo } from '@/data/trilhas'
import { nivelDe, ROLE_LABEL, ROLE_EMOJI } from '@/lib/gamification'
import { Trophy } from 'lucide-react'

export default function Ranking() {
  const { me } = useAuth()
  const [users, setUsers] = useState<any[]>([])
  const [xp, setXp] = useState<Record<string, number>>({})
  const [progresso, setProgresso] = useState<any[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [u, x, p] = await Promise.all([getUsers(), getTodosXP(), getTodosProgresso()])
        setUsers(u)
        setXp(x)
        setProgresso(p)
      } catch {
        /* silencioso: ranking carrega o que houver */
      } finally {
        setCarregando(false)
      }
    }
    load()
  }, [])

  // agrupa por papel, ordenado por XP
  const porRole: Record<string, any[]> = {}
  for (const u of users) {
    const role = u.role || 'vendedor'
    ;(porRole[role] = porRole[role] || []).push({ ...u, xp: xp[u.id] || 0 })
  }

  // Map usuário -> contagem de progresso concluído, montado uma única vez
  const concluidosPorUsuario = new Map<string, number>()
  for (const p of progresso) {
    if (p.status !== 'concluido') continue
    concluidosPorUsuario.set(p.user_id, (concluidosPorUsuario.get(p.user_id) || 0) + 1)
  }

  const concluidosDe = (userId: string, role: string) => {
    const trilha = trilhaDo(role)
    const total = concluidosPorUsuario.get(userId) || 0
    return `${total}/${trilha.modulos.length}`
  }

  const CORES = ['#FFD700', '#C0C0C0', '#CD7F32']

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <Trophy size={24} className="text-brand-orange" /> Ranking por função
        </h1>
        <p className="mt-1 text-sm text-white/70">
          Todo mundo vê a posição de todos, dentro da própria função. Os estudos contam para o
          funcionário do mês.
        </p>
      </div>

      {carregando ? (
        <p className="text-center text-sm text-muted-foreground">Carregando…</p>
      ) : (
        Object.entries(porRole).map(([role, lista]) => {
          const ordenada = lista.sort((a, b) => b.xp - a.xp)
          return (
            <div key={role} className="rounded-xl border border-border bg-card p-5">
              <p className="mb-3 flex items-center gap-2 font-black text-foreground">
                <span>{ROLE_EMOJI[role]}</span> {ROLE_LABEL[role] || role}
              </p>
              <div className="space-y-2">
                {ordenada.map((u, i) => {
                  const nivel = nivelDe(u.xp)
                  const souEu = u.id === me?.id
                  return (
                    <div
                      key={u.id}
                      className={`flex items-center gap-3 rounded-lg p-3 ${
                        souEu
                          ? 'border-2 border-brand-orange bg-brand-orange/5'
                          : i < 3
                            ? 'bg-muted/60'
                            : 'bg-muted/30'
                      }`}
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white"
                        style={{ background: i < 3 ? CORES[i] : '#94a3b8' }}
                      >
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-foreground">
                          {u.name || ROLE_LABEL[role]}{' '}
                          {souEu && <span className="text-brand-orange">(você)</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {nivel.emoji} {nivel.nome} · trilha {concluidosDe(u.id, role)}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-black text-brand-orange">
                        {u.xp} XP
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
