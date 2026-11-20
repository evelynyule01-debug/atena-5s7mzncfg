/* ATENA — Quiz: prova corrigida na hora, com nota e XP */
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { quizDo } from '@/data/quiz'
import { registrarQuiz, verificarTrilhaCompleta } from '@/services/atena'
import { trilhaDo } from '@/data/trilhas'
import { useAuth } from '@/hooks/use-auth'
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function Quiz() {
  const { slug } = useParams()
  const { me } = useAuth()
  const quiz = quizDo(slug || '')

  const [idx, setIdx] = useState(0)
  const [respostas, setRespostas] = useState<number[]>([])
  const [finalizado, setFinalizado] = useState(false)
  const [salvando, setSalvando] = useState(false)

  if (!quiz) {
    return (
      <div className="mx-auto max-w-2xl pt-10 text-center">
        <p className="text-lg font-bold">Avaliação não encontrada.</p>
        <Link to="/trilha" className="mt-2 inline-block text-brand-orange hover:underline">
          Voltar →
        </Link>
      </div>
    )
  }

  const total = quiz.questoes.length
  const acertos = respostas.filter((r, i) => r === quiz.questoes[i]?.correta).length
  const nota = Math.round((acertos / total) * 100)
  const aprovado = nota >= quiz.aprovacao
  const questao = quiz.questoes[idx]

  const responder = async (alt: number) => {
    const novas = [...respostas]
    novas[idx] = alt
    setRespostas(novas)
    if (idx < total - 1) {
      setIdx(idx + 1)
      return
    }
    setSalvando(true)
    const acertosFinais = novas.filter((r, i) => r === quiz.questoes[i].correta).length
    const notaFinal = Math.round((acertosFinais / total) * 100)
    try {
      const trilhaAtual = trilhaDo(me?.role || 'vendedor')
      const moduloDaTrilha = trilhaAtual.modulos.find((m) => m.quizSlug === quiz.slug)
      const moduleSlug = moduloDaTrilha?.slug || `avaliacao-${quiz.slug}`
      const r = await registrarQuiz(moduleSlug, notaFinal, quiz.aprovacao)
      const trilha = trilhaDo(me?.role || 'vendedor')
      await verificarTrilhaCompleta(
        me?.role || 'vendedor',
        trilha.modulos.map((m) => m.slug),
      )
      if (r.aprovado) toast({ title: `Aprovado com ${notaFinal}%! 🎉` })
      setFinalizado(true)
    } catch {
      toast({ title: 'Não deu para registrar. Tente de novo.', variant: 'destructive' })
    } finally {
      setSalvando(false)
    }
  }

  if (finalizado) {
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div
          className={`rounded-2xl border-2 p-8 text-center ${aprovado ? 'border-green-200 bg-green-50' : 'border-orange-200 bg-orange-50'}`}
        >
          <p className="text-5xl">{aprovado ? '🏆' : '💪'}</p>
          <h1 className="mt-3 text-2xl font-black text-foreground">
            {aprovado ? 'Aprovado!' : 'Quase lá!'}
          </h1>
          <p className="mt-1 text-4xl font-black text-brand-navy">{nota}%</p>
          <p className="text-sm text-muted-foreground">
            {acertos} de {total} certas · aprovação com {quiz.aprovacao}%
          </p>
        </div>

        <div className="space-y-2">
          {quiz.questoes.map((q, i) => {
            const acertou = respostas[i] === q.correta
            return (
              <div
                key={i}
                className={`rounded-xl border p-4 ${acertou ? 'border-green-200 bg-green-50/50' : 'border-red-200 bg-red-50/50'}`}
              >
                <p className="flex items-start gap-2 text-sm font-semibold text-foreground">
                  {acertou ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-600" />
                  ) : (
                    <XCircle size={16} className="mt-0.5 shrink-0 text-red-600" />
                  )}
                  {q.pergunta}
                </p>
                {!acertou && (
                  <p className="mt-1 pl-6 text-xs text-muted-foreground">
                    Correta: <b>{q.alternativas[q.correta]}</b>
                    {q.explicacao ? ` — ${q.explicacao}` : ''}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-2">
          {aprovado ? (
            <>
              <Link
                to="/"
                className="rounded-xl bg-brand-navy p-4 text-center font-bold text-white"
              >
                Voltar ao início
              </Link>
              <Link
                to="/certificados"
                className="rounded-xl border border-border bg-card p-4 text-center font-bold text-brand-navy"
              >
                Ver certificado
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                setIdx(0)
                setRespostas([])
                setFinalizado(false)
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-orange p-4 font-bold text-white"
            >
              <RotateCcw size={18} /> Tentar de novo
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-white/60">{quiz.titulo}</p>
        <h1 className="text-xl font-black text-white">
          Pergunta {idx + 1} de {total}
        </h1>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="accent-bar h-full transition-all"
            style={{ width: `${((idx + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <p className="text-lg font-bold text-foreground">{questao.pergunta}</p>
        <div className="mt-4 space-y-2">
          {questao.alternativas.map((alt, i) => (
            <button
              key={i}
              onClick={() => responder(i)}
              disabled={salvando}
              className="flex w-full items-center gap-3 rounded-lg border border-border bg-background p-3.5 text-left text-sm font-medium text-foreground transition hover:border-brand-orange hover:bg-brand-orange/5 disabled:opacity-60"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy/10 text-xs font-black text-brand-navy">
                {String.fromCharCode(65 + i)}
              </span>
              {alt}
            </button>
          ))}
        </div>
      </div>

      {salvando && <p className="text-center text-sm text-muted-foreground">Corrigindo…</p>}
    </div>
  )
}
