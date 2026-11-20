/* ATENA — Jogos: Quiz Relâmpago (12 perguntas, 15s cada, cada acerto vale XP) */
import { useEffect, useMemo, useState } from 'react'
import { RELAMPAGO } from '@/data/quiz'
import { registrarJogo, getMelhoresJogos } from '@/services/atena'
import { Timer, Zap, Trophy, RotateCcw } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

const TEMPO = 15

export default function Jogos() {
  const [rodando, setRodando] = useState(false)
  const [idx, setIdx] = useState(0)
  const [acertos, setAcertos] = useState(0)
  const [tempo, setTempo] = useState(TEMPO)
  const [feedback, setFeedback] = useState<'ok' | 'erro' | null>(null)
  const [fim, setFim] = useState(false)
  const [melhores, setMelhores] = useState<any[]>([])

  const [seed, setSeed] = useState(0)
  const perguntas = useMemo(() => [...RELAMPAGO].sort(() => Math.random() - 0.5), [seed])

  useEffect(() => {
    getMelhoresJogos()
      .then(setMelhores)
      .catch(() => {})
  }, [fim])

  useEffect(() => {
    if (!rodando || fim || feedback !== null) return
    if (tempo <= 0) {
      responder(-1)
      return
    }
    const t = setTimeout(() => setTempo(tempo - 1), 1000)
    return () => clearTimeout(t)
  }, [rodando, tempo, fim, feedback, idx])

  const iniciar = () => {
    setSeed((s) => s + 1)
    setRodando(true)
    setIdx(0)
    setAcertos(0)
    setTempo(TEMPO)
    setFeedback(null)
    setFim(false)
  }

  const responder = async (alt: number) => {
    const correta = perguntas[idx]?.correta
    const certo = alt === correta
    setFeedback(certo ? 'ok' : 'erro')
    const novosAcertos = acertos + (certo ? 1 : 0)
    if (certo) setAcertos(novosAcertos)

    setTimeout(async () => {
      setFeedback(null)
      if (idx < perguntas.length - 1) {
        setIdx(idx + 1)
        setTempo(TEMPO)
      } else {
        setRodando(false)
        setFim(true)
        try {
          const pontos = await registrarJogo(novosAcertos, perguntas.length)
          toast({ title: `+${pontos} XP ⚡` })
        } catch {
          /* XP do jogo registra quando a conexão volta */
        }
      }
    }, 650)
  }

  if (!rodando && !fim) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="brand-gradient rounded-2xl p-8 text-center">
          <p className="text-5xl">⚡</p>
          <h1 className="mt-2 text-2xl font-black text-white">Quiz Relâmpago</h1>
          <p className="mt-1 text-sm text-white/70">
            12 perguntas de conhecimento da loja, 15 segundos cada. Cada acerto vale 2 XP.
          </p>
          <button
            onClick={iniciar}
            className="mt-5 rounded-xl bg-brand-orange px-8 py-3 font-bold text-white shadow-lg transition hover:brightness-110"
          >
            Começar ⚡
          </button>
        </div>

        {melhores.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-3 flex items-center gap-2 font-bold text-foreground">
              <Trophy size={18} className="text-brand-orange" /> Melhores partidas
            </p>
            <div className="space-y-1.5">
              {melhores.slice(0, 8).map((m, i) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-foreground">#{i + 1} · Colaborador</span>
                  <span className="font-bold text-brand-orange">
                    {m.acertos} acertos · {m.pontos} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (fim) {
    return (
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border-2 border-brand-orange/40 bg-card p-8 text-center">
          <p className="text-5xl">{acertos >= 10 ? '🏆' : acertos >= 6 ? '⚡' : '💪'}</p>
          <h1 className="mt-2 text-2xl font-black text-foreground">
            {acertos} de {perguntas.length}
          </h1>
          <p className="text-sm text-muted-foreground">
            {acertos >= 10
              ? 'Mestre Relâmpago! Medalha liberada.'
              : 'Bom treino — jogue de novo para subir!'}
          </p>
          <button
            onClick={iniciar}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange p-3.5 font-bold text-white"
          >
            <RotateCcw size={18} /> Jogar de novo
          </button>
        </div>
      </div>
    )
  }

  const q = perguntas[idx]
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
        <span className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Zap size={16} className="text-brand-orange" /> Pergunta {idx + 1}/{perguntas.length}
        </span>
        <span
          className={`flex items-center gap-1.5 text-sm font-black ${tempo <= 5 ? 'text-red-500' : 'text-foreground'}`}
        >
          <Timer size={16} /> {tempo}s
        </span>
        <span className="text-sm font-bold text-brand-orange">{acertos} ✔</span>
      </div>

      <div
        className={`rounded-xl border-2 bg-card p-6 transition-colors ${feedback === 'ok' ? 'border-green-400' : feedback === 'erro' ? 'border-red-400' : 'border-border'}`}
      >
        <p className="text-lg font-bold text-foreground">{q.pergunta}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {q.alternativas.map((alt, i) => (
            <button
              key={i}
              onClick={() => responder(i)}
              disabled={feedback !== null}
              className="rounded-lg border border-border bg-background p-3 text-left text-sm font-medium text-foreground transition hover:border-brand-orange hover:bg-brand-orange/5 disabled:opacity-60"
            >
              {alt}
            </button>
          ))}
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="accent-bar h-full transition-all duration-1000"
          style={{ width: `${(tempo / TEMPO) * 100}%` }}
        />
      </div>
    </div>
  )
}
