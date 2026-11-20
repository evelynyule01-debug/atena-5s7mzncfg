migrate(
  (app) => {
    // Cadastro livre pelo link: cada colaborador cria a própria conta com o nome.
    // Ninguém se cadastra como gerência — só a gerência cria conta de gerência.
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    users.createRule =
      "(@request.auth.id = '' && @request.body.role != 'gerencia') || @request.auth.role = 'gerencia'"
    users.deleteRule = "id = @request.auth.id || @request.auth.role = 'gerencia'"
    app.save(users)

    // contas-semente por função saem — agora cada um cria a própria
    const antigas = [
      'gerencia@varejaodasbateriasms.com.br',
      'vendedor@varejaodasbateriasms.com.br',
      'tecnico@varejaodasbateriasms.com.br',
      'entregador@varejaodasbateriasms.com.br',
      'caixa@varejaodasbateriasms.com.br',
      'estoque@varejaodasbateriasms.com.br',
    ]
    for (const email of antigas) {
      try {
        app.delete(app.findAuthRecordByEmail('_pb_users_auth_', email))
      } catch (e) {}
    }

    // contas de gerência (autocadastro de gerência é bloqueado) — trocar a senha no 1º acesso
    const gerencias = [
      ['evelynyule@varejaodasbateriasms.com.br', 'Evelyn Yule'],
      ['gabriela@varejaodasbateriasms.com.br', 'Gabriela'],
    ]
    for (const [email, name] of gerencias) {
      try {
        app.findAuthRecordByEmail('_pb_users_auth_', email)
      } catch (e) {
        const r = new Record(app.findCollectionByNameOrId('_pb_users_auth_'))
        r.set('email', email)
        r.set('password', 'Atena@2026')
        r.set('passwordConfirm', 'Atena@2026')
        r.set('name', name)
        r.set('role', 'gerencia')
        r.set('verified', true)
        app.save(r)
      }
    }
  },
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    users.createRule = null
    users.deleteRule = null
    app.save(users)
    try {
      app.delete(
        app.findAuthRecordByEmail('_pb_users_auth_', 'evelynyule@varejaodasbateriasms.com.br'),
      )
    } catch (e) {}
  },
)
