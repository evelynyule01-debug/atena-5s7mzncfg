/* ATENA — Aula: 3 formatos (vídeo, documento, resumo) + links externos + caderno */
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { moduloDa, trilhaDo } from '@/data/trilhas'
import { concluirModulo, getNota, salvarNota } from '@/services/atena'
import {
  Video,
  FileText,
  Lightbulb,
  Link2,
  NotebookPen,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'

const ICONE: Record<string, any> = {
  video: Video,
  documento: FileText,
  resumo: Lightbulb,
  externo: Link2,
}
const ROTULO: Record<string, string> = {
  video: 'Aula em vídeo',
  documento: 'Documento original',
  resumo: 'Resumo / mapa mental',
  externo: 'Veja também (YouTube)',
}

export default function Modulo() {
  const { slug } = useParams()
  const { me } = useAuth()
  const navigate = useNavigate()
  const [nota, setNota] = useState('')
  const [notaOriginal, setNotaOriginal] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [concluindo, setConcluindo] = useState(false)

  const trilha = trilhaDo(me?.role || 'vendedor')
  const modulo = moduloDa(me?.role || 'vendedor', slug || '')

  useEffect(() => {
    if (!modulo) return
    getNota(modulo.slug)
      .then((n: any) => {
        setNota(n?.texto || '')
        setNotaOriginal(n?.texto || '')
      })
      .catch(() => {})
  }, [slug])

  if (!modulo) {
    return (
      <div className="mx-auto max-w-2xl pt-10 text-center">
        <p className="text-lg font-bold">Módulo não encontrado na sua trilha.</p>
        <Link to="/trilha" className="mt-2 inline-block text-brand-orange hover:underline">
          Voltar para a trilha →
        </Link>
      </div>
    )
  }

  const salvar = async () => {
    setSalvando(true)
    try {
      await salvarNota(modulo.slug, nota)
      setNotaOriginal(nota)
      toast({ title: 'Caderno salvo! 📓' })
    } catch {
      toast({ title: 'Não deu para salvar agora. Tente de novo.', variant: 'destructive' })
    } finally {
      setSalvando(false)
    }
  }

  const concluir = async () => {
    setConcluindo(true)
    try {
      await concluirModulo(modulo)
      toast({ title: `Módulo concluído! +${modulo.xp} XP ⚡` })
      navigate('/trilha')
    } catch {
      toast({ title: 'Não deu para registrar agora. Tente de novo.', variant: 'destructive' })
    } finally {
      setConcluindo(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-white/60">
          {trilha.emoji} Trilha {trilha.nome}
        </p>
        <h1 className="mt-1 text-2xl font-black text-white">{modulo.titulo}</h1>
        <p className="mt-1 text-sm text-white/70">{modulo.descricao}</p>
        <p className="mt-2 inline-block rounded-full bg-brand-orange px-3 py-1 text-xs font-bold text-white">
          +{modulo.xp} XP
        </p>
      </div>

      {/* Materiais nos 3 formatos */}
      {modulo.materiais.length > 0 ? (
        <div className="space-y-3">
          {modulo.materiais.map((m) => {
            const Ic = ICONE[m.tipo] || FileText
            return (
              <a
                key={m.label}
                href={m.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-brand-orange/60 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy">
                  <Ic size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-brand-orange">
                    {ROTULO[m.tipo] || 'Material'}
                  </p>
                  <p className="truncate font-semibold text-foreground">{m.label}</p>
                </div>
                <ArrowRight size={18} className="shrink-0 text-muted-foreground" />
              </a>
            )
          })}
        </div>
      ) : (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Este módulo é a avaliação — bom estudo!
        </p>
      )}

      {/* Caderno */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-2 flex items-center gap-2 font-bold text-foreground">
          <NotebookPen size={18} className="text-brand-orange" /> Meu caderno desta aula
        </div>
        <textarea
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          rows={5}
          placeholder="Anote aqui o que quiser lembrar: dicas, dúvidas, o que o material explicou do seu jeito…"
          className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25"
        />
        <button
          onClick={salvar}
          disabled={salvando || nota === notaOriginal}
          className="mt-2 rounded-lg bg-brand-navy px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {salvando ? 'Salvando…' : nota !== notaOriginal ? 'Salvar caderno' : 'Caderno salvo'}
        </button>
      </div>

      {/* Ação final */}
      {modulo.quizSlug ? (
        <Link
          to={`/quiz/${modulo.quizSlug}`}
          className="flex items-center justify-between rounded-xl bg-brand-orange p-5 font-bold text-white shadow-md transition hover:brightness-110"
        >
          <span>🎯 Fazer a avaliação</span>
          <ArrowRight />
        </Link>
      ) : (
        <button
          onClick={concluir}
          disabled={concluindo}
          className="flex w-full items-center justify-between rounded-xl bg-brand-navy p-5 font-bold text-white shadow-md transition hover:bg-brand-navy2 disabled:opacity-60"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={20} /> {concluindo ? 'Registrando…' : 'Concluir módulo'}
          </span>
          <ArrowRight />
        </button>
      )}
    </div>
  )
}
