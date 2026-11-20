/* ATENA — criar conta: cada colaborador entra com o próprio nome e escolhe a função */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import pb from '@/lib/pocketbase/client'
import { useAuth } from '@/hooks/use-auth'
import { Eye, EyeOff, BatteryCharging } from 'lucide-react'

const MASCOTE = 'https://varejaodasbateriasms.com.br/assets/images/landing/mascote-joinha.png'

const FUNCOES = [
  { value: 'vendedor', label: 'Vendedor' },
  { value: 'tecnico', label: 'Técnico / Garantia' },
  { value: 'entregador', label: 'Entregador' },
  { value: 'caixa', label: 'Caixa / Administrativo' },
  { value: 'estoque', label: 'Estoque' },
]

export default function CriarConta() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('vendedor')
  const [senha, setSenha] = useState('')
  const [conf, setConf] = useState('')
  const [ver, setVer] = useState(false)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const criar = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro('')
    if (senha.length < 8) {
      setErro('A senha precisa ter pelo menos 8 caracteres.')
      return
    }
    if (senha !== conf) {
      setErro('As senhas não conferem.')
      return
    }
    setCarregando(true)
    const emailLimpo = email.trim().toLowerCase()
    try {
      await pb.collection('users').create({
        name: nome.trim(),
        email: emailLimpo,
        password: senha,
        passwordConfirm: senha,
        role,
      })
      await login(emailLimpo, senha)
      navigate('/')
    } catch (err: any) {
      const msg = String(err?.response?.message || '')
      if (msg.includes('already exists') || msg.includes('value must be unique')) {
        setErro('Esse e-mail já tem conta. Toque em "Entrar" ou use outro e-mail.')
      } else {
        setErro('Não deu para criar agora. Confira os dados e tente de novo.')
      }
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="brand-gradient flex min-h-screen flex-col">
      <div className="accent-bar h-2 w-full" />
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm rounded-2xl bg-brand-offwhite p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-brand-orange">
              <img src={MASCOTE} alt="Mascote do Varejão" className="h-16 w-16 object-contain" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-brand-navy">
              Criar minha conta
            </h1>
            <p className="mt-1 text-sm font-medium text-brand-navy/60">
              Seu nome, sua função, sua trilha.
            </p>
          </div>

          <form onSubmit={criar} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">
                Seu nome
              </label>
              <input
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como a equipe te chama"
                className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">
                Seu e-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@varejaodasbateriasms.com.br"
                className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">
                Sua função
              </label>
              <select
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
              >
                {FUNCOES.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-brand-navy/50">
                A função define a sua trilha. Não dá para mudar sozinho depois.
              </p>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">
                Senha (mín. 6 caracteres)
              </label>
              <div className="relative">
                <input
                  type={ver ? 'text' : 'password'}
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Crie uma senha"
                  className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 pr-11 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
                />
                <button
                  type="button"
                  onClick={() => setVer(!ver)}
                  aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy/40 hover:text-brand-navy"
                >
                  {ver ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">
                Confirmar senha
              </label>
              <input
                type={ver ? 'text' : 'password'}
                required
                value={conf}
                onChange={(e) => setConf(e.target.value)}
                placeholder="Digite a senha de novo"
                className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
              />
            </div>

            {erro && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-navy px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-navy2 disabled:opacity-60"
            >
              <BatteryCharging size={18} />
              {carregando ? 'Criando…' : 'Criar conta e entrar'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-brand-navy/70">
            Já tem conta?{' '}
            <Link to="/login" className="font-bold text-brand-orange hover:underline">
              Entrar
            </Link>
          </p>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-brand-navy/50">
            Conta de gerência é criada só pela gerência — colaboradores escolhem a própria função
            aqui.
          </p>
        </div>
      </div>
    </div>
  )
}
