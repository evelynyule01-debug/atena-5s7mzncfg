/* ATENA — Minha Conta: trocar senha (seed exige troca no 1º acesso) */
import { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { trocarSenha } from '@/services/atena'
import { ROLE_LABEL } from '@/lib/gamification'
import { User, Eye, EyeOff, KeyRound } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function Conta() {
  const { me } = useAuth()
  const [atual, setAtual] = useState('')
  const [nova, setNova] = useState('')
  const [conf, setConf] = useState('')
  const [ver, setVer] = useState(false)
  const [salvando, setSalvando] = useState(false)

  const trocar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (nova.length < 6) {
      toast({ title: 'A nova senha precisa ter pelo menos 6 caracteres.', variant: 'destructive' })
      return
    }
    if (nova !== conf) {
      toast({ title: 'A confirmação não confere com a nova senha.', variant: 'destructive' })
      return
    }
    setSalvando(true)
    try {
      await trocarSenha(atual, nova)
      toast({ title: 'Senha trocada! Use a nova na próxima vez. 🔒' })
      setAtual('')
      setNova('')
      setConf('')
    } catch {
      toast({ title: 'A senha atual não confere. Tente de novo.', variant: 'destructive' })
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-5">
      <div className="brand-gradient rounded-2xl p-6">
        <h1 className="flex items-center gap-2 text-2xl font-black text-white">
          <User size={24} className="text-brand-orange" /> Minha Conta
        </h1>
        <p className="mt-1 text-sm text-white/70">
          {me?.name || 'Colaborador'} · {ROLE_LABEL[me?.role || ''] || me?.role}
        </p>
      </div>

      <form onSubmit={trocar} className="space-y-4 rounded-xl border border-border bg-card p-6">
        <p className="flex items-center gap-2 font-bold text-foreground">
          <KeyRound size={18} className="text-brand-orange" /> Trocar senha
        </p>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">
            Senha atual
          </label>
          <input
            type={ver ? 'text' : 'password'}
            required
            value={atual}
            onChange={(e) => setAtual(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">
            Nova senha (mín. 6 caracteres)
          </label>
          <input
            type={ver ? 'text' : 'password'}
            required
            value={nova}
            onChange={(e) => setNova(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">
            Confirmar nova senha
          </label>
          <input
            type={ver ? 'text' : 'password'}
            required
            value={conf}
            onChange={(e) => setConf(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25"
          />
        </div>
        <button
          type="button"
          onClick={() => setVer(!ver)}
          className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          {ver ? <EyeOff size={14} /> : <Eye size={14} />}{' '}
          {ver ? 'Ocultar senhas' : 'Mostrar senhas'}
        </button>
        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-lg bg-brand-navy p-3 font-bold text-white hover:bg-brand-navy2 disabled:opacity-60"
        >
          {salvando ? 'Salvando…' : 'Trocar senha'}
        </button>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Se é seu primeiro acesso, troque a senha inicial agora — ela é padrão e todo mundo sabe
          qual é.
        </p>
      </form>
    </div>
  )
}
