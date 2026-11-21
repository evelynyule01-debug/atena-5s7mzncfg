// ATENA — Varejão ID: enriquece a conta com a função vinda do ATLAS ANTES do
// e.next() (que é onde o PocketBase cria/atualiza a conta e escreve a sessão).
// Papel ATLAS -> trilha ATENA.
onRecordAuthWithOAuth2Request((e) => {
  const raw = e.oauth2User && e.oauth2User.rawUser ? e.oauth2User.rawUser : null
  if (raw && raw.role && e.record) {
    const MAPA = {
      Gerencia: 'gerencia',
      Compras: 'vendedor',
      Administrativo: 'caixa',
      Loja: 'vendedor',
      Entregador: 'entregador',
    }
    const roleAtena = MAPA[raw.role]
    if (roleAtena) {
      e.record.set('role', roleAtena)
    }
  }
  return e.next()
}, 'users')
