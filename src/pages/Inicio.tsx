/* ATENA — Início: saudação com mascote, XP, nível e próximo passo */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { trilhaDo } from '@/data/trilhas'
import { nivelDe, proximoNivel, ROLE_LABEL } from '@/lib/gamification'
import { getMeuProgresso, getMeuXP, getMinhasMedalhas } from '@/services/atena'
import { ArrowRight, Zap, Trophy, BookOpen } from 'lucide-react'

const MASCOTE = 'https://varejaodasbateriasms.com.br/assets/images/landing/mascote-joinha.png'

const SAUDACOES = [
  'Bora ligar os motores!',
  'Hoje a loja aprende mais!',
  'Conhecimento é carga cheia!',
  'Sua próxima partida começa aqui!',
]

export default function Inicio() {
  const { me } = useAuth()
  const [xp, setXp] = useState(0)
  const [medalhas, setMedalhas] = useState<any[]>([])
  const [progresso, setProgresso] = useState<any[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [x, m, p] = await Promise.all([getMeuXP(), getMinhasMedalhas(), getMeuProgresso()])
        setXp(x)
        setMedalhas(m)
        setProgresso(p)
      } catch {
        /* silencioso: início carrega o que houver */
      } finally {
        setCarregando(false)
      }
    }
    load()
  }, [])

  const trilha = trilhaDo(me?.role || 'vendedor')
  const concluidos = new Set(
    progresso.filter((p: any) => p.status === 'concluido').map((p: any) => p.module_slug),
  )
  const proximo = trilha.modulos.find((m) => !concluidos.has(m.slug))
  const nivel = nivelDe(xp)
  const next = proximoNivel(xp)
  const saudacao = SAUDACOES[new Date().getDay() % SAUDACOES.length]
  const pct = next
    ? Math.min(100, Math.round(((xp - nivel.min) / (next.min - nivel.min)) * 100))
    : 100

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Hero */}
      <div className="brand-gradient relative overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-5">
          <img
            src={MASCOTE}
            alt="Mascote do Varejão"
            className="hidden h-24 w-24 shrink-0 object-contain sm:block animate-float"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white/70">
              {ROLE_LABEL[me?.role || '']} · ATENA
            </p>
            <h1 className="text-2xl font-black text-white md:text-3xl">{saudacao}</h1>
            <p className="mt-1 text-sm text-white/60">
              {carregando
                ? 'Carregando seu progresso…'
                : `${concluidos.size} de ${trilha.modulos.length} módulos da sua trilha concluídos.`}
            </p>
          </div>
        </div>
      </div>

      {/* XP e nível */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Zap size={16} className="text-brand-orange" /> XP total
          </div>
          <p className="mt-2 text-3xl font-black text-foreground">{xp}</p>
          {next && (
            <p className="text-xs text-muted-foreground">
              Faltam {next.min - xp} para {next.nome}
            </p>
          )}
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trophy size={16} className="text-brand-orange" /> Nível
          </div>
          <p className="mt-2 text-3xl font-black text-foreground">
            {nivel.emoji} {nivel.nome}
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="accent-bar h-full rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <BookOpen size={16} className="text-brand-orange" /> Medalhas
          </div>
          <p className="mt-2 text-3xl font-black text-foreground">{medalhas.length}</p>
          <Link to="/medalhas" className="text-xs font-medium text-brand-orange hover:underline">
            Ver minhas medalhas →
          </Link>
        </div>
      </div>

      {/* Próximo passo */}
      {proximo ? (
        <Link
          to={`/modulo/${proximo.slug}`}
          className="group flex items-center justify-between rounded-xl border-2 border-brand-orange/40 bg-card p-5 transition hover:border-brand-orange hover:shadow-md"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-brand-orange">
              Próximo passo da sua trilha
            </p>
            <p className="mt-1 text-lg font-bold text-foreground">{proximo.titulo}</p>
            <p className="text-sm text-muted-foreground">{proximo.descricao}</p>
          </div>
          <ArrowRight className="shrink-0 text-brand-orange transition group-hover:translate-x-1" />
        </Link>
      ) : (
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <p className="text-lg font-bold text-foreground">🏆 Trilha completa!</p>
          <p className="text-sm text-muted-foreground">Seu certificado já está disponível.</p>
          <Link
            to="/certificados"
            className="mt-2 inline-block text-sm font-medium text-brand-orange hover:underline"
          >
            Ver certificado →
          </Link>
        </div>
      )}

      {/* Atalhos */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/trilha"
          className="rounded-xl border border-border bg-card p-5 transition hover:border-brand-orange/50 hover:shadow-sm"
        >
          <p className="font-bold text-foreground">🗺️ Minha Trilha</p>
          <p className="text-sm text-muted-foreground">
            Todos os módulos da sua função, na ordem certa.
          </p>
        </Link>
        <Link
          to="/jogos"
          className="rounded-xl border border-border bg-card p-5 transition hover:border-brand-orange/50 hover:shadow-sm"
        >
          <p className="font-bold text-foreground">⚡ Quiz Relâmpago</p>
          <p className="text-sm text-muted-foreground">
            Jogo rápido de conhecimento — cada acerto vale XP.
          </p>
        </Link>
      </div>
    </div>
  )
}
