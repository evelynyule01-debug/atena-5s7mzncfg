/* ATENA — quiz com perguntas dos testes reais da loja (Drive ADM + computador) */

export type Questao = {
  pergunta: string
  alternativas: string[]
  correta: number
  explicacao?: string
}
export type Quiz = { slug: string; titulo: string; aprovacao: number; questoes: Questao[] }

export const QUIZZES: Quiz[] = [
  {
    slug: 'cultura',
    titulo: 'Teste de integração',
    aprovacao: 70,
    questoes: [
      {
        pergunta:
          'Qual a importância de perguntar ao cliente se ele tem a bateria velha (sucata) para a troca?',
        alternativas: [
          'A bateria velha vale desconto: entregando a antiga, o preço da nova sai menor — e o descarte correto é responsabilidade ambiental da loja com as fábricas',
          'É apenas uma cobrança extra da loja para lucrar mais',
          'A bateria velha precisa ser descartada pelo cliente em lixo comum',
          'Só serve para a loja revender a bateria usada',
        ],
        correta: 0,
        explicacao:
          'A troca é uma obrigação embutida no preço: sem a velha, o preço sobe. E o destino correto da sucata é com as fábricas, que reaproveitam o chumbo e eliminam o líquido químico com segurança.',
      },
      {
        pergunta:
          'Quando o cliente chega dizendo que a bateria estragou e está na garantia, qual o primeiro passo?',
        alternativas: [
          'Trocar a bateria na hora, sem verificar nada',
          'Ver no sistema a data da venda e a marca, e solicitar o certificado de garantia para conferir a numeração com a impressa na bateria',
          'Mandar o cliente direto para a fábrica',
          'Cobrar o teste antes de qualquer verificação',
        ],
        correta: 1,
      },
      {
        pergunta: 'O cliente veio bravo porque não entendeu suas explicações. O que fazer?',
        alternativas: [
          'Passar o problema para o responsável do setor',
          'Esperar o problema se resolver sozinho',
          'Acompanhar a reclamação até a solução completa, independentemente do cargo ou tempo de casa',
          'Explicar que não foi sua culpa',
        ],
        correta: 2,
        explicacao:
          'Reclamação ignorada cresce. Quem recebe acompanha até o fim — não passa a bola.',
      },
      {
        pergunta: 'Quando devo falar sobre a taxa de deslocamento?',
        alternativas: [
          'Depois que o cliente reclamar',
          'Nunca — a taxa não existe',
          'Ao finalizar a venda, ao explicar a garantia: ela é de fábrica e, se o cliente não puder trazer a bateria, cobramos o deslocamento',
          'Só depois que a entrega já foi feita',
        ],
        correta: 2,
      },
      {
        pergunta: 'Numa venda delivery, o que perguntar primeiro para tudo sair perfeito?',
        alternativas: [
          'O valor máximo que o cliente pode pagar',
          'Qual o veículo e o ano, e se o cliente tem a bateria velha para troca — depois as especificações da bateria nova, garantia e linha',
          'Se o cliente prefere entrega de manhã ou à tarde',
          'O endereço e nada mais',
        ],
        correta: 1,
      },
      {
        pergunta: 'Qual a função da bateria?',
        alternativas: [
          'Fornecer energia ao motor de partida e ao sistema de ignição',
          'Alimentar todo o sistema elétrico com o motor desligado',
          'Auxiliar o alternador e estabilizar a tensão do sistema elétrico',
          'Todas as anteriores estão corretas',
        ],
        correta: 3,
      },
      {
        pergunta: 'Por que retirar a chave do contato durante a troca da bateria?',
        alternativas: [
          'Para economizar combustível',
          'Para evitar travamento e outros acionamentos elétricos',
          'Não faz diferença',
          'Só por segurança da chave não se perder',
        ],
        correta: 1,
      },
      {
        pergunta:
          'Qual a ordem correta dos testes do sistema elétrico antes de instalar a bateria?',
        alternativas: [
          'Alternador, fuga de corrente, motor de partida, regulador',
          'Motor de partida, alternador, fuga de corrente, regulador',
          'Fuga de corrente, motor de partida, alternador, regulador de voltagem',
          'Regulador, fuga de corrente, alternador, motor de partida',
        ],
        correta: 2,
      },
      {
        pergunta: 'O que é CCA?',
        alternativas: [
          'A capacidade em ampères-hora da bateria',
          'Cold Cranking Amps — a corrente máxima que a bateria fornece a -18 °C; quanto maior, mais força de arranque no frio',
          'O peso da bateria em quilos',
          'A tensão nominal da bateria',
        ],
        correta: 1,
      },
      {
        pergunta: 'Por que a bateria Start-Stop é mais cara?',
        alternativas: [
          'Só pelo marketing da marca',
          'Ela é feita para suportar muito mais partidas do motor, com ciclo de vida em média 3x maior que a convencional',
          'Porque é importada',
          'Porque tem mais garantia apenas no papel',
        ],
        correta: 1,
      },
    ],
  },
  {
    slug: 'vendedor',
    titulo: 'Avaliação — Vendedor',
    aprovacao: 70,
    questoes: [
      {
        pergunta:
          'Qual a diferença entre preço e valor — e como usar isso quando o cliente diz que está caro?',
        alternativas: [
          'Preço é o número; valor é o que o produto resolve. Quando dizem que está caro, mostre o que a bateria certa evita: pane, remarque, retrabalho',
          'Preço e valor são a mesma coisa',
          'Dê desconto imediato para não perder o cliente',
          'Diga que é o preço da concorrência que está errado',
        ],
        correta: 0,
      },
      {
        pergunta: 'No processo de fabricação, quais elementos fazem parte da bateria?',
        alternativas: [
          'Chumbo, ácido sulfúrico, água destilada, separadores e caixa plástica',
          'Lítio, cobalto e níquel',
          'Apenas plástico e metal',
          'Carbono e grafeno',
        ],
        correta: 0,
      },
      {
        pergunta: 'Por que dominar a parte técnica importa na venda?',
        alternativas: [
          'Para impressionar o cliente com palavras difíceis',
          'Para indicar a bateria certa com segurança, responder objeções e passar confiança — cliente não compra preço, compra certeza',
          'Não importa, quem decide é o estoque',
          'Porque a gerência exige',
        ],
        correta: 1,
      },
      {
        pergunta: 'O que transmitir durante TODO o atendimento?',
        alternativas: [
          'Pressa para fechar a venda',
          'Confiança, escuta, clareza e acompanhamento — do "bom dia" até a garantia explicada',
          'Somente o preço, que é o que interessa',
          'Que a decisão é do cliente e você só registra',
        ],
        correta: 1,
      },
      {
        pergunta: 'Cliente desmerece o produto dizendo que é caro. Qual a melhor resposta?',
        alternativas: [
          'Mostrar o custo de ficar na rua com o carro que não pega',
          'Comparar com o mais barato do concorrente',
          'Concordar e oferecer o modelo mais barato sem explicar a diferença',
          'Explicar o que está dentro do preço: linha, garantia, teste gratuito, instalação e suporte',
        ],
        correta: 3,
      },
      {
        pergunta: 'Qual a função da bateria?',
        alternativas: [
          'Só ligar o carro',
          'Partida, ignição, alimentar o sistema com motor desligado, auxiliar o alternador e estabilizar a tensão — todas corretas',
          'Carregar o celular',
          'Fazer o som tocar mais alto',
        ],
        correta: 1,
      },
      {
        pergunta: 'O que é o CCA e por que ele importa na venda?',
        alternativas: [
          'É o código do produto no sistema',
          'Cold Cranking Amps — corrente de arranque a frio; bateria com CCA adequado ao carro garante partida no frio e menos garantia',
          'É a garantia em meses',
          'É o preço com desconto',
        ],
        correta: 1,
      },
      {
        pergunta: 'Qual a diferença entre bateria de primeira e segunda linha?',
        alternativas: [
          'Nenhuma, só muda a embalagem',
          'Primeira linha tem mais CCA, mais garantia e liga com chumbo mais puro; segunda linha é para quem busca preço',
          'Segunda linha dura mais',
          'Primeira linha só é vendida para empresas',
        ],
        correta: 1,
      },
    ],
  },
  {
    slug: 'tecnico',
    titulo: 'Avaliação — Responsável Técnico / Garantia',
    aprovacao: 70,
    questoes: [
      {
        pergunta: 'Cliente chega e reclama de garantia. Qual o procedimento inicial?',
        alternativas: [
          'Trocar na hora sem testar',
          'Ver data da venda e marca no sistema, pedir o certificado e conferir a numeração com a bateria',
          'Recusar atendimento',
          'Cobrar o teste antes de ouvir o cliente',
        ],
        correta: 1,
      },
      {
        pergunta: 'Quais aspectos físicos analisar na bateria que chega para garantia?',
        alternativas: [
          'Caixa (furos, rachaduras, queda), polos (forçados/afundados), nível de água quando aplicável e sinais de sobrecarga',
          'Apenas a cor da caixa',
          'Somente o peso',
          'Nada, o teste elétrico basta',
        ],
        correta: 0,
      },
      {
        pergunta: 'Cliente não sabe onde está o certificado de garantia. Como proceder?',
        alternativas: [
          'Negar a garantia',
          'Atender com empatia: verificar no sistema, orientar que a partir do código na bateria conseguimos confirmar a venda e seguir o procedimento',
          'Trocar sem verificar nada',
          'Mandar o cliente voltar com o certificado, sem alternativa',
        ],
        correta: 1,
      },
      {
        pergunta:
          'Garantia EXTERNA (não comprou na loja): qual o procedimento e por que cobrar a recarga?',
        alternativas: [
          'Recusar atendimento',
          'Testar e, se aprovada, acionar a fábrica mediante recarga — a recarga cobre o serviço de carga/teste que a loja executa',
          'Trocar grátis igual',
          'Cobrar o preço de bateria nova',
        ],
        correta: 1,
      },
      {
        pergunta: 'O que é corrente nominal da bateria?',
        alternativas: [
          'A corrente que a bateria fornece continuamente em regime nominal',
          'A tensão de 12V',
          'O peso do chumbo',
          'O número de série',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual o CCA da Moura M78LE?',
        alternativas: ['750 CCA', '600 CCA', '650 CCA', '500 CCA'],
        correta: 0,
      },
      {
        pergunta: 'Qual o CCA da Moura M75LD?',
        alternativas: ['750 CCA', '600 CCA', '550 CCA', '500 CCA'],
        correta: 1,
      },
      {
        pergunta: 'Qual o CCA da Heliar HEFB52PD?',
        alternativas: ['620 CCA', '550 CCA', '700 CCA', '600 CCA'],
        correta: 0,
      },
      {
        pergunta: 'Qual o CCA da Moura M60GD?',
        alternativas: ['480 CCA', '470 CCA', '460 CCA', '450 CCA'],
        correta: 0,
      },
      {
        pergunta: 'Qual o CCA da Real 18CA / 50D?',
        alternativas: ['350 CCA', '315 CCA', '300 CCA', '280 CCA'],
        correta: 1,
      },
      {
        pergunta: 'Qual a diferença das baterias EFB e AGM das convencionais (SLI)?',
        alternativas: [
          'EFB e AGM suportam ciclos profundos e partidas frequentes (Start-Stop); a SLI é convencional, para partida simples',
          'Não há diferença elétrica',
          'AGM é mais fraca',
          'EFB não existe no Brasil',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual a ordem dos testes do sistema elétrico antes de instalar a bateria?',
        alternativas: [
          'Fuga de corrente → motor de partida → alternador → regulador de voltagem',
          'Alternador → regulador → fuga → partida',
          'Partida → fuga → alternador → regulador',
          'Regulador → alternador → partida → fuga',
        ],
        correta: 0,
      },
    ],
  },
  {
    slug: 'entregador',
    titulo: 'Avaliação — Entregador',
    aprovacao: 70,
    questoes: [
      {
        pergunta: 'Antes de sair para a entrega, no que prestar atenção?',
        alternativas: [
          'Endereço, contato do cliente, bateria correta (modelo e Ah), casco/troca, rota e checklist de saída',
          'Apenas o endereço',
          'Nada, o sistema já garante tudo',
          'Só o valor da venda',
        ],
        correta: 0,
      },
      {
        pergunta: 'Por que efetuar o teste ANTES de instalar a bateria?',
        alternativas: [
          'Para garantir que o problema era mesmo a bateria e não gerar garantia indevida — em 99% dos casos o defeito não é bateria',
          'Para ganhar tempo',
          'Não é necessário',
          'Só quando o cliente pede',
        ],
        correta: 0,
      },
      {
        pergunta: 'Cliente "bravo" na entrega. Qual a postura?',
        alternativas: [
          'Responder na mesma altura',
          'Manter calma, escutar, não levar para o pessoal e resolver com empatia dentro do procedimento',
          'Sair do local sem entregar',
          'Chamar a polícia',
        ],
        correta: 1,
      },
      {
        pergunta: 'Constatar que o problema do cliente NÃO é bateria. O que fazer?',
        alternativas: [
          'Instalar a bateria mesmo assim',
          'Explicar com clareza, mostrar o teste, não trocar o que não precisa e orientar o próximo passo (mecânico/eletricista)',
          'Cobrar a instalação e sair',
          'Deixar a bateria e ir embora',
        ],
        correta: 1,
      },
      {
        pergunta: 'Cliente se recusa a entregar o casco. Como argumentar?',
        alternativas: [
          'Explicar que a bateria velha é parte do negócio: o preço da nova considera a troca, e o descarte correto é responsabilidade da loja com as fábricas',
          'Sair sem a bateria velha e avisar a gerência depois',
          'Chamar a polícia',
          'Cobrar o casco por fora',
        ],
        correta: 0,
      },
      {
        pergunta: 'Cliente não está no local informado. Como proceder?',
        alternativas: [
          'Ir embora direto',
          'Ligar/WhatsApp pelo contato do pedido, aguardar um tempo razoável, registrar a tentativa e seguir as orientações da loja',
          'Deixar a bateria com o vizinho',
          'Cancelar a venda sozinho',
        ],
        correta: 1,
      },
      {
        pergunta: 'Por que retirar a chave do contato durante a troca?',
        alternativas: [
          'Para evitar travamento e acionamentos elétricos inesperados',
          'Para testar a bateria do cliente',
          'Não é necessário',
          'Porque a chave atrapalha',
        ],
        correta: 0,
      },
      {
        pergunta: 'O que é CCA?',
        alternativas: [
          'Cold Cranking Amps — corrente de arranque a frio; mede a força da bateria em baixa temperatura',
          'Capacidade de carga em ampères-hora',
          'Código de controle do fabricante',
          'Certificado de garantia',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual a diferença entre primeira e segunda linha?',
        alternativas: [
          'Primeira linha: mais CCA, garantia maior e chumbo mais puro; segunda linha: economia',
          'Segunda linha é melhor',
          'Não há diferença',
          'Primeira linha é só marketing',
        ],
        correta: 0,
      },
    ],
  },
  {
    slug: 'caixa',
    titulo: 'Avaliação — Operador de Caixa / Aux. Administrativo',
    aprovacao: 70,
    questoes: [
      {
        pergunta: 'Empresa sem cadastro quer faturar. Qual o procedimento?',
        alternativas: [
          'Faturar direto e cadastrar depois',
          'Seguir o processo de venda para clientes jurídicos sem cadastro: coletar documentos, cadastrar e só então faturar',
          'Recusar a venda',
          'Faturar no CPF do sócio',
        ],
        correta: 1,
      },
      {
        pergunta: 'Entregador volta e a cobrança saiu errada. O que fazer?',
        alternativas: [
          'Deixar como está e ajustar no fim do mês',
          'Corrigir imediatamente e registrar — erro de cobrança vira retrabalho, prejuízo e cliente desconfiado',
          'Cobrar a diferença do entregador',
          'Cancelar a venda',
        ],
        correta: 1,
      },
      {
        pergunta: 'Antes do entregador sair, o que alinhar?',
        alternativas: [
          'Endereço, contato, forma de pagamento, valor a cobrar, troco e se há taxa de deslocamento',
          'Nada, ele já sabe',
          'Só o endereço',
          'O horário do almoço',
        ],
        correta: 0,
      },
      {
        pergunta: 'Por que não preencher o certificado antes de instalar e testar?',
        alternativas: [
          'Porque o certificado só vale depois que a bateria passa no teste — preencher antes gera garantia de produto que pode nem ser o certo para o carro',
          'Porque dá trabalho',
          'Não faz diferença',
          'Porque o sistema não permite',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual o período de teste para garantia e por que esse tempo?',
        alternativas: [
          '24 a 48 horas de carga e teste — tempo necessário para descarregar, recarregar e testar com confiabilidade antes do laudo',
          '5 minutos',
          '1 semana obrigatória',
          'Não há teste',
        ],
        correta: 0,
      },
      {
        pergunta: 'No lançamento de despesa (compra e resgate), o que colocar na observação?',
        alternativas: [
          'Informações completas: o que é, para quem/onde, referência do documento e vínculo com a venda/quem autorizou',
          'Só o valor',
          'Nada',
          'Apenas a data',
        ],
        correta: 0,
      },
      {
        pergunta: 'Qual a importância de entender e seguir as regras e normas da empresa?',
        alternativas: [
          'Regras claras mostram o que é esperado, evitam constrangimento, dão base para advertência ou elogio e mantêm o ambiente saudável',
          'Nenhuma, regras são burocracia',
          'Só servem para punir',
          'São para a gerência, não para o caixa',
        ],
        correta: 0,
      },
    ],
  },
]

export const quizDo = (slug: string) => QUIZZES.find((q) => q.slug === slug)

/* Quiz Relâmpago (jogo) — perguntas rápidas de conhecimento geral da loja */
export const RELAMPAGO: Questao[] = [
  {
    pergunta: 'Qual a função da bateria?',
    alternativas: [
      'Partida e ignição',
      'Alimentar o sistema com motor desligado',
      'Estabilizar a tensão',
      'Todas as anteriores',
    ],
    correta: 3,
  },
  {
    pergunta: 'O que significa CCA?',
    alternativas: [
      'Corrente de arranque a frio',
      'Capacidade de carga anual',
      'Código do certificado',
      'Carga completa automática',
    ],
    correta: 0,
  },
  {
    pergunta: 'Ordem correta dos testes elétricos?',
    alternativas: [
      'Fuga → partida → alternador → regulador',
      'Partida → fuga → regulador → alternador',
      'Alternador → fuga → partida',
      'Regulador → partida → fuga',
    ],
    correta: 0,
  },
  {
    pergunta: 'Por que retirar a chave do contato na troca?',
    alternativas: [
      'Evitar travamento elétrico',
      'Economizar bateria',
      'Não faz diferença',
      'Testar o alarme',
    ],
    correta: 0,
  },
  {
    pergunta: 'Bateria Start-Stop dura em média…',
    alternativas: ['3x mais que a convencional', 'Menos que a convencional', 'Igual', '1 semana'],
    correta: 0,
  },
  {
    pergunta: 'O certificado de garantia deve ser preenchido…',
    alternativas: ['Depois de instalar e testar', 'Antes de instalar', 'Nunca', 'No mês seguinte'],
    correta: 0,
  },
  {
    pergunta: 'Período de teste de garantia na loja?',
    alternativas: ['24 a 48 horas', '5 minutos', '6 meses', 'Não existe'],
    correta: 0,
  },
  {
    pergunta: 'A sucata do cliente serve para…',
    alternativas: [
      'Desconto na troca e descarte correto com as fábricas',
      'Nada',
      'Revenda direta',
      'Decoração',
    ],
    correta: 0,
  },
  {
    pergunta: 'Quando falar da taxa de deslocamento?',
    alternativas: [
      'Ao explicar a garantia na venda',
      'Depois da reclamação',
      'Nunca',
      'Só no delivery',
    ],
    correta: 0,
  },
  {
    pergunta: 'Reclamação de cliente é responsabilidade de…',
    alternativas: [
      'Quem recebe — acompanhar até resolver',
      'Só da gerência',
      'Do fabricante',
      'Ninguém',
    ],
    correta: 0,
  },
  {
    pergunta: 'Bateria EFB/AGM é indicada para carros…',
    alternativas: [
      'Com sistema Start-Stop',
      'A diesel antigos',
      'Que não ligam nunca',
      'De coleção',
    ],
    correta: 0,
  },
  {
    pergunta: 'Primeira linha x segunda linha: a primeira tem…',
    alternativas: [
      'Mais CCA e garantia maior',
      'Menos garantia',
      'Mesma coisa',
      'Só embalagem melhor',
    ],
    correta: 0,
  },
]
