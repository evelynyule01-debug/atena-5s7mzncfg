// ATENA — Varejão ID: depois do login único completar (e.next()), encaixa a
// função vinda do ATLAS na trilha ATENA correspondente.
// O papel é gravado DEPOIS do e.next() porque a criação da conta passa pela
// regra da coleção (que bloqueia autocadastro como gerência) — com o papel
// vazio no momento da criação a regra deixa passar, e o hook (contexto
// interno, sem regras) grava o papel certo em seguida.
onRecordAuthWithOAuth2Request((e) => {
  e.next()
  try {
    const raw = e.oauth2User && e.oauth2User.rawUser ? e.oauth2User.rawUser : null
    if (!raw || !raw.role || !e.record) return
    const MAPA = {
      Gerencia: 'gerencia',
      Compras: 'vendedor',
      Administrativo: 'caixa',
      Loja: 'vendedor',
      Entregador: 'entregador',
    }
    const roleAtena = MAPA[raw.role]
    if (!roleAtena) return
    if (e.record.get('role') !== roleAtena) {
      e.record.set('role', roleAtena)
      $app.save(e.record)
    }
  } catch (err) {
    // papel não veio — mantém o que a conta já tem
  }
}, 'users')
