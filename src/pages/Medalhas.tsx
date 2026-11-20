/* ATENA — Medalhas: conquistas do colaborador */
import { useEffect, useState } from 'react'
import { getMinhasMedalhas } from '@/services/atena'
import { MEDALHAS } from '@/lib/gamification'
import { Medal } from 'lucide-react'

export default function Medalhas() {
  const [minhas, setMinhas] = useState<string[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    getMinhasMedalhas()
      .then((m) => setMinhas(m.map((x: any) => x.medalha)))
      .catch(() => {})
      .finally(() => setCarregando(false))
  }, [])

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <Medal size={24} className="text-brand-orange" /> Medalhas
        </h1>
        <p className="mt-1 text-sm text-white/70">
          {carregando
            ? 'Carregando…'
            : `${minhas.length} de ${MEDALHAS.length} conquistas desbloqueadas`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {MEDALHAS.map((m) => {
          const tem = minhas.includes(m.slug)
          return (
            <div
              key={m.slug}
              className={`rounded-xl border-2 p-5 text-center transition ${
                tem
                  ? 'border-brand-orange/50 bg-card shadow-sm'
                  : 'border-border bg-muted/30 opacity-60'
              }`}
            >
              <p className={`text-4xl ${tem ? '' : 'grayscale'}`}>{m.emoji}</p>
              <p className="mt-2 font-bold text-foreground">{m.nome}</p>
              <p className="mt-1 text-xs text-muted-foreground">{m.descricao}</p>
              {tem && (
                <span className="mt-2 inline-block rounded-full bg-brand-orange px-2.5 py-0.5 text-[10px] font-black text-white">
                  DESBLOQUEADA
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
