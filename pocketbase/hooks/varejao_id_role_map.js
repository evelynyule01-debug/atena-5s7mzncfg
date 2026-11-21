// ATENA — Varejão ID: grava a função vinda do ATLAS na conta ATENA.
// Caminho determinístico: o hook roda DEPOIS do e.next() (conta já criada com
// o e-mail), então busca o papel direto no ATLAS pelo e-mail da conta —
// rota própria do ATLAS que só este hook consegue chamar (secret no cofre).
routerAdd('POST', '/backend/v1/varejao-id/role-lookup', (e) => {
  const body = e.requestInfo().body || {}
  const email = (body.email || '').trim().toLowerCase()
  const secret = body.secret || ''
  if (!email || secret !== ($secrets.get('VAREJAO_ID_ATENA_SECRET') || '')) {
    return e.unauthorizedError('não autorizado')
  }
  try {
    const user = $app.findAuthRecordByEmail('users', email)
    return e.json(200, { role: user.getString('role') || '' })
  } catch (err) {
    return e.json(200, { role: '' })
  }
})

onRecordAuthWithOAuth2Request((e) => {
  e.next()
  try {
    if (!e.record || !e.record.email()) return
    const res = $http.send({
      url: 'https://atlas-gestao-interna-765f6.shrd03.internal.goskip.dev/backend/v1/varejao-id/role-lookup',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: e.record.email(),
        secret: $secrets.get('VAREJAO_ID_ATENA_SECRET') || '',
      }),
      timeout: 10,
    })
    if (res.statusCode !== 200 || !res.json || !res.json.role) return
    const MAPA = {
      Gerencia: 'gerencia',
      Compras: 'vendedor',
      Administrativo: 'caixa',
      Loja: 'vendedor',
      Entregador: 'entregador',
    }
    const roleAtena = MAPA[res.json.role]
    if (!roleAtena) return
    if (e.record.get('role') !== roleAtena) {
      e.record.set('role', roleAtena)
      $app.save(e.record)
    }
  } catch (err) {
    // papel não veio — mantém o que a conta já tem
  }
}, 'users')
