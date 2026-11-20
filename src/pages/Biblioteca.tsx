/* ATENA — Biblioteca: os 161 materiais do acervo, com busca por área */
import { useMemo, useState } from 'react'
import { ACERVO, AREAS } from '@/data/acervo'
import { Library, Search, ExternalLink } from 'lucide-react'

const CORES: Record<string, string> = {
  MP4: 'bg-red-100 text-red-700',
  PDF: 'bg-red-100 text-red-700',
  DOCX: 'bg-blue-100 text-blue-700',
  GDOC: 'bg-blue-100 text-blue-700',
  XLSX: 'bg-green-100 text-green-700',
  GSHEET: 'bg-green-100 text-green-700',
  PNG: 'bg-purple-100 text-purple-700',
  GFORM: 'bg-amber-100 text-amber-700',
  PPTX: 'bg-orange-100 text-orange-700',
}

export default function Biblioteca() {
  const [busca, setBusca] = useState('')
  const [area, setArea] = useState('')

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return ACERVO.filter(
      (i) =>
        (!area || i.area === area) &&
        (!q || i.titulo.toLowerCase().includes(q) || i.area.toLowerCase().includes(q)),
    )
  }, [busca, area])

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <Library size={24} className="text-brand-orange" /> Biblioteca
        </h1>
        <p className="mt-1 text-sm text-white/70">
          Todo o material de conhecimento da loja: {ACERVO.length} itens de {AREAS.length} áreas.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar material… (ex.: garantia, instalação, caixa)"
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-3 text-sm text-foreground outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25"
          />
        </div>
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand-orange"
        >
          <option value="">Todas as áreas</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <p className="text-xs font-medium text-muted-foreground">
        {filtrados.length} {filtrados.length === 1 ? 'material' : 'materiais'}
      </p>

      <div className="grid gap-2">
        {filtrados.map((i) => (
          <a
            key={i.link}
            href={i.link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-3.5 transition hover:border-brand-orange/60 hover:shadow-sm"
          >
            <span
              className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-black ${CORES[i.tipo] || 'bg-muted text-muted-foreground'}`}
            >
              {i.tipo}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{i.titulo}</p>
              <p className="text-xs text-muted-foreground">{i.area}</p>
            </div>
            <ExternalLink size={15} className="shrink-0 text-muted-foreground" />
          </a>
        ))}
      </div>
    </div>
  )
}
