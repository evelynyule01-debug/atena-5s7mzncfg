// ATENA — perfil padrão na criação de conta.
// O cadastro público (src/pages/CriarConta.tsx) acontece ANTES de existir
// qualquer sessão autenticada: acoplar este hook a $apis.requireAuth()
// bloquearia a criação de todo usuário novo e violaria o próprio critério
// ("todo novo usuário for criado com o perfil 'vendedor'").
// Por isso o hook é de CRIAÇÃO de registro da coleção users
// (onRecordCreateRequest), sem middleware de sessão: ele roda no servidor,
// sobrescreve QUALQUER valor de role vindo do cliente e garante que todo
// usuário novo nasce 'vendedor', sem possibilidade de escolher outro perfil.
onRecordCreateRequest((e) => {
  const record = e.record
  if (!record || record.collection().name !== 'users') {
    e.next()
    return
  }

  // Sobrescreve qualquer role vinda do cliente: o cliente não escolhe perfil.
  record.set('role', 'vendedor')

  e.next()
}, 'users')
