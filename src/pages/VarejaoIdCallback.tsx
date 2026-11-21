/* ATENA — callback do Varejão ID (não usado: o fluxo OIDC nativo do PocketBase
   cuida do redirect em /api/oauth2-redirect). Página de erro amigável se alguém cair aqui. */
import { useNavigate } from 'react-router-dom'

export default function VarejaoIdCallback() {
  const navigate = useNavigate()
  return (
    <div className="brand-gradient flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-brand-offwhite p-8 text-center shadow-2xl">
        <p className="text-2xl font-black text-brand-navy">Quase lá!</p>
        <p className="mt-2 text-sm text-brand-navy/60">
          Se o login não continuou sozinho, volte e entre de novo pelo botão Varejão ID.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="mt-5 w-full rounded-lg bg-brand-navy p-3 font-bold text-white"
        >
          Voltar ao login
        </button>
      </div>
    </div>
  )
}
