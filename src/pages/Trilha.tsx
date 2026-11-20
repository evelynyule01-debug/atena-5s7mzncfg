/* ATENA — Minha Trilha: módulos na ordem, com progresso e liberação em sequência */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { trilhaDo } from '@/data/trilhas'
import { getMeuProgresso } from '@/services/atena'
import { CheckCircle2, Lock, PlayCircle, FileText, Video, Lightbulb, Link2 } from 'lucide-react'

const ICONE = { video: Video, documento: FileText, resumo: Lightbulb, externo: Link2 }

export default function Trilha() {
  const { me } = useAuth()
  const [progresso, setProgresso] = useState<any[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    getMeuProgresso()
      .then(setProgresso)
      .finally(() => setCarregando(false))
  }, [])

  const trilha = trilhaDo(me?.role || 'vendedor')
  const map = new Map(progresso.map((p: any) => [p.module_slug, p]))
  const concluidos = new Set(
    progresso.filter((p: any) => p.status === 'concluido').map((p: any) => p.module_slug),
  )
  const pct = Math.round((concluidos.size / trilha.modulos.length) * 100)

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="text-2xl font-black text-white">
          {trilha.emoji} Trilha {trilha.nome}
        </h1>
        <p className="mt-1 text-sm text-white/70">
          {concluidos.size} de {trilha.modulos.length} módulos concluídos
        </p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/20">
          <div
            className="accent-bar h-full rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {carregando ? (
        <p className="text-center text-sm text-muted-foreground">Carregando…</p>
      ) : (
        <ol className="space-y-3">
          {trilha.modulos.map((m, i) => {
            const p = map.get(m.slug)
            const feito = p?.status === 'concluido'
            const anteriorFeito = i === 0 || concluidos.has(trilha.modulos[i - 1].slug)
            const liberado = feito || anteriorFeito
            return (
              <li key={m.slug}>
                <Link
                  to={liberado ? `/modulo/${m.slug}` : '#'}
                  className={`flex items-start gap-4 rounded-xl border p-5 transition ${
                    feito
                      ? 'border-green-200 bg-green-50/60'
                      : liberado
                        ? 'border-border bg-card hover:border-brand-orange/60 hover:shadow-sm'
                        : 'cursor-not-allowed border-border/60 bg-muted/40 opacity-70'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {feito ? (
                      <CheckCircle2 className="text-green-600" size={26} />
                    ) : liberado ? (
                      <PlayCircle className="text-brand-orange" size={26} />
                    ) : (
                      <Lock className="text-muted-foreground" size={24} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Módulo {i + 1}
                      </span>
                      {feito && (
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">
                          CONCLUÍDO
                        </span>
                      )}
                      {m.quizSlug && !feito && (
                        <span className="rounded-full bg-brand-orange/10 px-2 py-0.5 text-[10px] font-bold text-brand-orange">
                          AVALIAÇÃO
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-bold text-foreground">{m.titulo}</p>
                    <p className="text-sm text-muted-foreground">{m.descricao}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="font-semibold text-brand-orange">+{m.xp} XP</span>
                      {m.materiais.map((mat) => {
                        const Ic = ICONE[mat.tipo] || FileText
                        return (
                          <span key={mat.label} className="inline-flex items-center gap-1">
                            <Ic size={12} /> {mat.tipo}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
