export type BlogPostIconName =
  | "price"
  | "broken-key"
  | "car"
  | "coded-key"

export type BlogPostSection = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export type BlogPostFaq = {
  question: string
  answer: string
}

export type BlogPostData = {
  slug: string
  icon: BlogPostIconName
  category: string
  title: string
  excerpt: string
  metaTitle: string
  metaDescription: string
  publishedAt: string
  updatedAt: string
  readingTime: string
  featured: boolean
  keywords: string[]
  introduction: string
  sections: BlogPostSection[]
  faq: BlogPostFaq[]
  relatedServiceSlugs: string[]
}

export const blogPosts: BlogPostData[] = [
  {
    slug: "quanto-custa-chaveiro-em-osasco",
    icon: "price",
    category: "Preços e atendimento",
    title:
      "Quanto custa um chaveiro em Osasco? Veja o que influencia o preço",
    excerpt:
      "Entenda por que o valor de um serviço de chaveiro varia conforme a fechadura, o horário, a localização e o tipo de atendimento.",
    metaTitle: "Quanto Custa um Chaveiro em Osasco?",
    metaDescription:
      "Saiba o que influencia o preço de um chaveiro em Osasco, como solicitar uma estimativa e quais informações enviar antes do atendimento.",
    publishedAt: "2026-07-18T09:00:00-03:00",
    updatedAt: "2026-07-18T09:00:00-03:00",
    readingTime: "6 min de leitura",
    featured: true,
    keywords: [
      "quanto custa chaveiro em Osasco",
      "preço chaveiro Osasco",
      "chaveiro 24 horas Osasco",
      "valor abertura de porta",
    ],
    introduction:
      "Uma das primeiras perguntas feitas por quem precisa de um chaveiro é quanto o atendimento vai custar. Não existe um valor único para todos os serviços, porque cada situação envolve mecanismos, horários, deslocamentos e níveis de complexidade diferentes.",
    sections: [
      {
        title: "Por que o preço de um chaveiro pode variar?",
        paragraphs: [
          "O preço é normalmente definido após uma avaliação inicial do problema. Uma porta residencial simples, uma fechadura danificada e um veículo com sistema eletrônico exigem técnicas, ferramentas e tempos de execução diferentes.",
          "O horário também pode influenciar. Atendimentos durante a madrugada, finais de semana ou feriados podem envolver condições diferentes de um serviço agendado em horário comercial.",
        ],
        bullets: [
          "Tipo de porta, fechadura ou veículo",
          "Complexidade e tempo necessário para o serviço",
          "Horário e dia do atendimento",
          "Distância até a localização",
          "Necessidade de peças ou novos componentes",
        ],
      },
      {
        title: "Quais informações ajudam a receber uma estimativa?",
        paragraphs: [
          "Quanto mais informações forem enviadas antes do deslocamento, mais objetiva poderá ser a orientação inicial. Uma fotografia da porta, da fechadura, da chave ou do painel do veículo pode ajudar a identificar o tipo de mecanismo envolvido.",
          "Em serviços automotivos, é importante informar a marca, o modelo, o ano e a versão do veículo. Em serviços residenciais, informe se a porta é de madeira, vidro, metal ou outro material.",
        ],
        bullets: [
          "Descrição objetiva do problema",
          "Bairro ou localização aproximada",
          "Fotografias da porta, fechadura ou chave",
          "Marca, modelo e ano, em casos automotivos",
          "Horário em que o atendimento é necessário",
        ],
      },
      {
        title: "Desconfie de valores muito baixos sem avaliação",
        paragraphs: [
          "Um orçamento apresentado sem nenhuma pergunta sobre o problema pode não considerar a situação real. Em alguns casos, um valor inicialmente muito baixo pode aumentar depois que o profissional chega ao local.",
          "O mais seguro é explicar o problema, enviar fotografias e confirmar quais condições estão incluídas na estimativa. Se houver necessidade de troca de peças, isso também deve ser informado antes da execução.",
        ],
      },
      {
        title: "Como solicitar atendimento em Osasco",
        paragraphs: [
          "Para consultar um atendimento com o Chaveiro Douglas, envie uma mensagem pelo WhatsApp com sua localização e uma breve descrição do problema. Caso seja possível, anexe fotografias para facilitar a análise inicial.",
          "O atendimento está disponível para situações residenciais, comerciais e automotivas em Osasco e regiões próximas, sujeito à disponibilidade e ao deslocamento.",
        ],
      },
    ],
    faq: [
      {
        question: "Existe uma tabela fixa de preços?",
        answer:
          "Não existe um único preço para todos os serviços. O valor depende da fechadura, do veículo, da complexidade, do horário, da localização e da eventual necessidade de peças.",
      },
      {
        question: "É possível receber um valor pelo WhatsApp?",
        answer:
          "É possível receber uma orientação ou estimativa inicial. Fotografias e informações detalhadas ajudam, mas a confirmação definitiva pode depender da avaliação presencial.",
      },
      {
        question: "O atendimento durante a madrugada é mais caro?",
        answer:
          "O horário pode influenciar o valor do atendimento. As condições devem ser confirmadas diretamente antes do deslocamento.",
      },
    ],
    relatedServiceSlugs: [
      "abertura-de-portas",
      "chaveiro-automotivo",
      "troca-de-fechaduras",
    ],
  },
  {
    slug: "chave-quebrou-dentro-da-fechadura",
    icon: "broken-key",
    category: "Portas e fechaduras",
    title:
      "Chave quebrou dentro da fechadura: o que fazer sem piorar o problema",
    excerpt:
      "Veja quais cuidados tomar quando parte da chave fica presa na fechadura e por que forçar o mecanismo pode aumentar o dano.",
    metaTitle: "Chave Quebrou Dentro da Fechadura: O Que Fazer?",
    metaDescription:
      "Saiba o que fazer quando a chave quebra dentro da fechadura, quais tentativas evitar e quando chamar um chaveiro em Osasco.",
    publishedAt: "2026-07-18T09:10:00-03:00",
    updatedAt: "2026-07-18T09:10:00-03:00",
    readingTime: "5 min de leitura",
    featured: false,
    keywords: [
      "chave quebrou dentro da fechadura",
      "tirar chave quebrada",
      "chaveiro em Osasco",
      "fechadura travada",
    ],
    introduction:
      "Quando uma chave quebra dentro da fechadura, a reação mais comum é tentar retirar o fragmento imediatamente. Dependendo da posição e do estado do cilindro, uma tentativa inadequada pode empurrar a peça ainda mais para dentro ou danificar o mecanismo.",
    sections: [
      {
        title: "Pare de girar ou forçar a fechadura",
        paragraphs: [
          "Se a chave apresentou resistência antes de quebrar, a fechadura pode estar desalinhada, desgastada ou travada. Continuar forçando o fragmento pode causar danos adicionais ao cilindro.",
          "Evite inserir outra chave, chave de fenda, faca ou objeto pontiagudo. Além do risco de ferimento, esses objetos podem prender o fragmento em uma posição mais difícil.",
        ],
      },
      {
        title: "Quando o fragmento está visível",
        paragraphs: [
          "Se uma parte considerável da chave estiver para fora e o mecanismo não estiver sob pressão, pode parecer simples puxá-la. Mesmo assim, é importante evitar movimentos laterais ou torções.",
          "Se o fragmento não sair facilmente, interrompa a tentativa. Uma chave quebrada pode ficar presa entre os componentes internos da fechadura.",
        ],
        bullets: [
          "Não empurre o fragmento para dentro",
          "Não aplique cola sobre a chave",
          "Não tente girar a fechadura com ferramentas improvisadas",
          "Não aplique força excessiva",
        ],
      },
      {
        title: "Por que a chave pode quebrar?",
        paragraphs: [
          "Chaves desgastadas ficam mais finas em determinadas áreas e podem perder resistência. Cópias imprecisas, fechaduras sem manutenção e portas desalinhadas também aumentam o esforço necessário para girar o mecanismo.",
          "Depois da retirada do fragmento, é importante verificar se o problema estava somente na chave ou se a fechadura também apresenta desgaste.",
        ],
      },
      {
        title: "Quando chamar um chaveiro",
        paragraphs: [
          "Se o fragmento ficou totalmente dentro do cilindro, se a porta está trancada ou se a fechadura já apresentava problemas, o mais indicado é solicitar uma avaliação profissional.",
          "Envie uma fotografia da fechadura e informe se a porta está aberta ou fechada. Essas informações ajudam a compreender a situação antes do deslocamento.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso usar cola para retirar a chave quebrada?",
        answer:
          "Não é recomendado. A cola pode escorrer para dentro do cilindro, prender componentes internos e transformar uma retirada simples em uma troca completa da fechadura.",
      },
      {
        question: "É necessário trocar toda a fechadura?",
        answer:
          "Nem sempre. A necessidade de troca depende do estado do cilindro, da fechadura e do motivo que causou a quebra.",
      },
      {
        question: "Uma chave desgastada pode ser copiada?",
        answer:
          "Depende do nível de desgaste. Em alguns casos, a cópia pode reproduzir imperfeições e continuar apresentando dificuldades.",
      },
    ],
    relatedServiceSlugs: [
      "abertura-de-portas",
      "troca-de-fechaduras",
      "copia-de-chaves",
    ],
  },
  {
    slug: "chave-trancada-dentro-do-carro",
    icon: "car",
    category: "Chaveiro automotivo",
    title:
      "Trancou a chave dentro do carro? Veja como agir com segurança",
    excerpt:
      "Saiba quais informações reunir, quais tentativas evitar e como solicitar um atendimento automotivo em Osasco.",
    metaTitle: "Trancou a Chave Dentro do Carro? Veja o Que Fazer",
    metaDescription:
      "Trancou a chave dentro do carro? Veja como agir com segurança e como solicitar um chaveiro automotivo em Osasco.",
    publishedAt: "2026-07-18T09:20:00-03:00",
    updatedAt: "2026-07-18T09:20:00-03:00",
    readingTime: "5 min de leitura",
    featured: false,
    keywords: [
      "chave dentro do carro",
      "abrir carro trancado",
      "chaveiro automotivo Osasco",
      "chaveiro 24 horas",
    ],
    introduction:
      "Perceber que a chave ficou dentro do veículo é uma situação desconfortável, especialmente quando acontece à noite ou longe de casa. A prioridade deve ser manter a segurança e evitar métodos improvisados que possam danificar portas, vidros e componentes eletrônicos.",
    sections: [
      {
        title: "Verifique todas as portas e possibilidades",
        paragraphs: [
          "Antes de solicitar o atendimento, confirme se todas as portas e o porta-malas estão realmente trancados. Alguns veículos podem manter uma porta destravada, dependendo da forma como o fechamento ocorreu.",
          "Verifique também se existe uma chave reserva acessível e se algum familiar ou pessoa autorizada pode levá-la até o local.",
        ],
      },
      {
        title: "Evite ferramentas improvisadas",
        paragraphs: [
          "Cabides, arames, chaves de fenda e tentativas de afastar a porta podem riscar a pintura, deformar borrachas de vedação e danificar os mecanismos internos.",
          "Veículos modernos também possuem airbags laterais, sensores, chicotes elétricos e sistemas de segurança instalados no interior das portas.",
        ],
        bullets: [
          "Não force a parte superior da porta",
          "Não introduza objetos próximos aos vidros",
          "Não tente quebrar o vidro sem uma emergência real",
          "Não permita atendimento sem verificar a identificação",
        ],
      },
      {
        title: "Informações necessárias para o atendimento",
        paragraphs: [
          "Ao falar com o chaveiro, informe a marca, o modelo, o ano, a versão do veículo e sua localização. Também explique onde a chave está visível dentro do carro.",
          "Por segurança, pode ser necessário apresentar documento do veículo ou comprovação de que você está autorizado a solicitar a abertura.",
        ],
      },
      {
        title: "Crianças ou animais dentro do veículo",
        paragraphs: [
          "Se houver uma criança, pessoa vulnerável ou animal preso dentro de um veículo quente, a situação deve ser tratada como emergência. Entre em contato imediatamente com os serviços públicos de emergência.",
          "Não aguarde um atendimento comum quando existir risco imediato à vida ou à saúde.",
        ],
      },
    ],
    faq: [
      {
        question: "O chaveiro consegue abrir qualquer veículo?",
        answer:
          "A compatibilidade varia conforme a marca, o modelo, o ano e o sistema de acesso. Essas informações devem ser enviadas antes do deslocamento.",
      },
      {
        question: "É preciso apresentar documento?",
        answer:
          "Por segurança, pode ser solicitada comprovação de propriedade ou autorização para realizar a abertura.",
      },
      {
        question: "O serviço funciona durante a madrugada?",
        answer:
          "O atendimento funciona 24 horas, sujeito à disponibilidade e ao deslocamento para o endereço informado.",
      },
    ],
    relatedServiceSlugs: [
      "chaveiro-automotivo",
      "chaves-codificadas",
      "copia-de-chaves",
    ],
  },
  {
    slug: "como-funciona-chave-codificada",
    icon: "coded-key",
    category: "Chaves automotivas",
    title:
      "Chave codificada: como funciona e quando é necessário programar",
    excerpt:
      "Entenda a diferença entre o corte da lâmina e a programação eletrônica de uma chave automotiva codificada.",
    metaTitle: "Chave Codificada: Como Funciona e Quando Programar",
    metaDescription:
      "Entenda como funciona uma chave codificada, o que é transponder e quando a programação automotiva pode ser necessária.",
    publishedAt: "2026-07-18T09:30:00-03:00",
    updatedAt: "2026-07-18T09:30:00-03:00",
    readingTime: "7 min de leitura",
    featured: false,
    keywords: [
      "chave codificada",
      "programação de chave automotiva",
      "transponder automotivo",
      "chave codificada Osasco",
    ],
    introduction:
      "Em muitos veículos, a chave não serve apenas para movimentar a fechadura ou o cilindro de ignição. Ela também possui um componente eletrônico que precisa ser reconhecido pelo sistema de segurança do automóvel.",
    sections: [
      {
        title: "O que é uma chave codificada?",
        paragraphs: [
          "A chave codificada normalmente possui um pequeno transponder. Quando a chave é aproximada da ignição, o veículo verifica se o código eletrônico está autorizado.",
          "Se o código não for reconhecido, o motor pode não funcionar mesmo que a lâmina metálica consiga girar o cilindro.",
        ],
      },
      {
        title: "Corte e programação são serviços diferentes",
        paragraphs: [
          "O corte mecânico reproduz o formato da lâmina utilizada nas fechaduras e na ignição. A programação registra ou adapta o componente eletrônico ao sistema do veículo.",
          "Uma chave pode estar corretamente cortada e ainda assim não ligar o automóvel porque o transponder não foi programado.",
        ],
        bullets: [
          "Corte da lâmina mecânica",
          "Identificação do transponder",
          "Programação ou cadastro eletrônico",
          "Teste de abertura e funcionamento",
          "Configuração de controle remoto, quando aplicável",
        ],
      },
      {
        title: "Quando pode ser necessária uma nova programação?",
        paragraphs: [
          "A programação pode ser necessária quando todas as chaves foram perdidas, quando uma chave reserva será adicionada ou quando existe uma falha de reconhecimento.",
          "A viabilidade depende da marca, do modelo, do ano, da versão e do sistema utilizado pelo fabricante.",
        ],
      },
      {
        title: "Quais informações enviar ao chaveiro?",
        paragraphs: [
          "Informe marca, modelo, ano e versão do veículo. Explique também se existe alguma chave funcionando e se o problema começou após troca de bateria, queda ou dano físico.",
          "Essas informações ajudam a verificar a compatibilidade dos equipamentos antes do atendimento.",
        ],
      },
    ],
    faq: [
      {
        question: "Toda chave com controle remoto é codificada?",
        answer:
          "Nem sempre. O controle remoto e o transponder podem ser sistemas separados, embora muitas chaves modernas possuam ambos.",
      },
      {
        question: "Uma chave codificada pode ser copiada?",
        answer:
          "Em muitos casos, sim. A possibilidade depende do sistema, do veículo e da disponibilidade dos componentes compatíveis.",
      },
      {
        question: "É possível fazer uma chave sem possuir a original?",
        answer:
          "Em alguns veículos, sim. O processo e a viabilidade precisam ser avaliados individualmente.",
      },
    ],
    relatedServiceSlugs: [
      "chaves-codificadas",
      "chaveiro-automotivo",
      "copia-de-chaves",
    ],
  },
]

export function getBlogPostBySlug(
  slug: string
): BlogPostData | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(date))
}