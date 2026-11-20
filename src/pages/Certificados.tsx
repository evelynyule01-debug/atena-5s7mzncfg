/* ATENA — Certificados: emitido ao fechar a trilha (evidência NR1) */
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { getMeusCertificados } from '@/services/atena'
import { trilhaDo } from '@/data/trilhas'
import { ROLE_LABEL } from '@/lib/gamification'
import { Award, Printer } from 'lucide-react'

const MASCOTE = 'https://varejaodasbateriasms.com.br/assets/images/landing/mascote-joinha.png'

export default function Certificados() {
  const { me } = useAuth()
  const [certs, setCerts] = useState<any[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    getMeusCertificados()
      .then(setCerts)
      .catch(() => {})
      .finally(() => setCarregando(false))
  }, [])

  const trilha = trilhaDo(me?.role || 'vendedor')

  const imprimir = () => window.print()

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <Award size={24} className="text-brand-orange" /> Certificados
        </h1>
        <p className="mt-1 text-sm text-white/70">
          Emitidos automaticamente ao completar a trilha — valem como evidência de treinamento
          (NR1).
        </p>
      </div>

      {carregando ? (
        <p className="text-center text-sm text-muted-foreground">Carregando…</p>
      ) : certs.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-4xl">📜</p>
          <p className="mt-2 font-bold text-foreground">Nenhum certificado ainda</p>
          <p className="text-sm text-muted-foreground">
            Complete todos os módulos da trilha {trilha.nome} e passe na avaliação para emitir o
            seu.
          </p>
        </div>
      ) : (
        certs.map((c) => {
          const data = c.emitted_at ? new Date(c.emitted_at) : null
          return (
            <div
              key={c.id}
              className="overflow-hidden rounded-2xl border-2 border-brand-orange/40 bg-card"
            >
              <div className="accent-bar h-2" />
              <div className="p-8 text-center">
                <img src={MASCOTE} alt="Mascote" className="mx-auto h-20 w-20 object-contain" />
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-navy/60">
                  Certificado de Conclusão
                </p>
                <h2 className="mt-2 text-2xl font-black text-brand-navy">
                  {me?.name || 'Colaborador'}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  concluiu a trilha{' '}
                  <b className="text-brand-navy">{ROLE_LABEL[c.trilha] || c.trilha}</b> na Academia
                  de Treinamento ATENA do Varejão das Baterias.
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {data ? `Emitido em ${data.toLocaleDateString('pt-BR')}` : ''}
                </p>
                <button
                  onClick={imprimir}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-navy2"
                >
                  <Printer size={16} /> Imprimir / salvar PDF
                </button>
              </div>
              <div className="brand-gradient p-3 text-center text-[10px] text-white/70">
                © Varejão das Baterias — ATENA · Plataforma de treinamento de colaboradores
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
