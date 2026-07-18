export type ServiceIconName =
  | "door"
  | "car"
  | "code"
  | "lock"
  | "key"
  | "refresh"

export type ServiceContentItem = {
  title: string
  description: string
}

export type ServiceFaqItem = {
  question: string
  answer: string
}

export type ServicePageData = {
  slug: string
  icon: ServiceIconName
  name: string
  shortDescription: string
  metaTitle: string
  metaDescription: string
  heading: string
  introduction: string
  highlights: string[]
  situations: ServiceContentItem[]
  benefits: ServiceContentItem[]
  faq: ServiceFaqItem[]
  relatedSlugs: string[]
}

export const services: ServicePageData[] = [
  {
    slug: "abertura-de-portas",
    icon: "door",
    name: "Abertura de portas",
    shortDescription:
      "Atendimento para portas residenciais e comerciais em Osasco, com avaliação do tipo de fechadura e da técnica mais adequada.",
    metaTitle: "Abertura de Portas em Osasco 24 Horas",
    metaDescription:
      "Serviço de abertura de portas em Osasco para residências e estabelecimentos comerciais. Atendimento 24 horas com contato direto pelo WhatsApp.",
    heading: "Abertura de portas em Osasco com atendimento 24 horas",
    introduction:
      "Ficou para fora de casa, perdeu a chave ou a fechadura parou de funcionar? O Chaveiro Douglas realiza abertura de portas residenciais e comerciais em Osasco, avaliando o mecanismo antes de iniciar o serviço.",
    highlights: [
      "Atendimento 24 horas",
      "Residências e comércios",
      "Osasco e regiões próximas",
    ],
    situations: [
      {
        title: "Chave perdida ou esquecida",
        description:
          "Atendimento quando a chave foi perdida, ficou dentro do imóvel ou não está disponível.",
      },
      {
        title: "Fechadura travada",
        description:
          "Avaliação de fechaduras que não giram, apresentam resistência ou deixaram de funcionar.",
      },
      {
        title: "Chave quebrada",
        description:
          "Análise do cilindro e retirada do fragmento quando tecnicamente possível.",
      },
    ],
    benefits: [
      {
        title: "Avaliação antes da abertura",
        description:
          "O tipo de porta, fechadura e problema é analisado antes da execução.",
      },
      {
        title: "Contato direto",
        description:
          "Você explica a situação diretamente ao profissional responsável pelo atendimento.",
      },
      {
        title: "Orientação transparente",
        description:
          "As possibilidades do serviço são explicadas antes do início do procedimento.",
      },
    ],
    faq: [
      {
        question: "É possível abrir a porta sem danificar a fechadura?",
        answer:
          "Em muitos casos, sim. Isso depende do modelo, das condições da fechadura e do motivo do bloqueio. O profissional avalia a situação antes de definir a técnica.",
      },
      {
        question: "O atendimento funciona durante a madrugada?",
        answer:
          "Sim. O atendimento funciona 24 horas, sujeito à disponibilidade e à estimativa de deslocamento para a localização informada.",
      },
      {
        question: "Quanto custa uma abertura de porta?",
        answer:
          "O valor varia conforme o modelo da porta, o tipo de fechadura, o problema encontrado, o horário e a localização. Envie fotos pelo WhatsApp para uma análise inicial.",
      },
    ],
    relatedSlugs: [
      "troca-de-fechaduras",
      "troca-de-segredo",
      "copia-de-chaves",
    ],
  },
  {
    slug: "chaveiro-automotivo",
    icon: "car",
    name: "Chaveiro automotivo",
    shortDescription:
      "Abertura de veículos e atendimento para diferentes situações envolvendo chaves automotivas em Osasco.",
    metaTitle: "Chaveiro Automotivo em Osasco 24 Horas",
    metaDescription:
      "Chaveiro automotivo em Osasco para abertura de veículos e serviços relacionados a chaves automotivas. Atendimento 24 horas.",
    heading: "Chaveiro automotivo em Osasco para situações emergenciais",
    introduction:
      "Trancou a chave dentro do veículo, perdeu a chave ou está com dificuldade para acessar o carro? Informe a marca, o modelo e o ano para verificar a disponibilidade do atendimento automotivo.",
    highlights: [
      "Abertura de veículos",
      "Atendimento 24 horas",
      "Contato direto pelo WhatsApp",
    ],
    situations: [
      {
        title: "Chave dentro do veículo",
        description:
          "Atendimento quando as portas foram travadas e a chave permaneceu dentro do carro.",
      },
      {
        title: "Perda da chave",
        description:
          "Orientação inicial para casos em que a chave automotiva foi perdida ou extraviada.",
      },
      {
        title: "Problemas no acesso",
        description:
          "Avaliação de situações envolvendo fechadura, chave ou sistema de acesso do veículo.",
      },
    ],
    benefits: [
      {
        title: "Identificação do veículo",
        description:
          "A marca, o modelo e o ano são verificados antes da confirmação do serviço.",
      },
      {
        title: "Atendimento em Osasco",
        description:
          "Deslocamento para diferentes bairros da cidade e regiões próximas.",
      },
      {
        title: "Orientação antes do deslocamento",
        description:
          "Você recebe informações iniciais sobre o atendimento pelo WhatsApp.",
      },
    ],
    faq: [
      {
        question: "Quais veículos podem ser atendidos?",
        answer:
          "A compatibilidade varia conforme a marca, o modelo, o ano e o sistema do veículo. Envie essas informações antes do deslocamento.",
      },
      {
        question: "É preciso apresentar documento do veículo?",
        answer:
          "Por segurança, o profissional pode solicitar comprovação de propriedade ou autorização para realizar o atendimento.",
      },
      {
        question: "O chaveiro automotivo funciona 24 horas?",
        answer:
          "Sim. A disponibilidade e o prazo estimado devem ser confirmados pelo WhatsApp ou telefone.",
      },
    ],
    relatedSlugs: [
      "chaves-codificadas",
      "copia-de-chaves",
      "abertura-de-portas",
    ],
  },
  {
    slug: "chaves-codificadas",
    icon: "code",
    name: "Chaves codificadas",
    shortDescription:
      "Atendimento para diferentes modelos de chaves automotivas codificadas, conforme compatibilidade com o veículo.",
    metaTitle: "Chaves Codificadas em Osasco",
    metaDescription:
      "Serviços para chaves automotivas codificadas em Osasco. Consulte a compatibilidade informando marca, modelo e ano do veículo.",
    heading: "Chaves codificadas em Osasco para diferentes veículos",
    introduction:
      "Veículos modernos utilizam sistemas eletrônicos que precisam reconhecer o código da chave. O atendimento depende da compatibilidade com a marca, o modelo e o ano do veículo.",
    highlights: [
      "Consulta de compatibilidade",
      "Chaves automotivas",
      "Atendimento em Osasco",
    ],
    situations: [
      {
        title: "Perda da chave principal",
        description:
          "Avaliação das possibilidades disponíveis quando a chave codificada foi perdida.",
      },
      {
        title: "Necessidade de chave reserva",
        description:
          "Consulta para produção de uma chave adicional compatível com o veículo.",
      },
      {
        title: "Falha no reconhecimento",
        description:
          "Orientação inicial quando o veículo não reconhece corretamente a chave.",
      },
    ],
    benefits: [
      {
        title: "Consulta por modelo",
        description:
          "A viabilidade é analisada com base na marca, no modelo e no ano informado.",
      },
      {
        title: "Atendimento especializado",
        description:
          "Uso de procedimentos próprios para sistemas automotivos compatíveis.",
      },
      {
        title: "Informações antecipadas",
        description:
          "A compatibilidade e as condições do atendimento são verificadas antes do serviço.",
      },
    ],
    faq: [
      {
        question: "Toda chave de carro é codificada?",
        answer:
          "Não. Isso varia conforme a marca, o modelo, o ano e a configuração do veículo.",
      },
      {
        question: "É possível fazer uma chave sem ter a original?",
        answer:
          "Em alguns veículos, sim. A possibilidade precisa ser analisada individualmente conforme o sistema instalado.",
      },
      {
        question: "Quais informações devo enviar?",
        answer:
          "Informe marca, modelo, ano, versão do veículo e se existe alguma chave disponível.",
      },
    ],
    relatedSlugs: [
      "chaveiro-automotivo",
      "copia-de-chaves",
      "abertura-de-portas",
    ],
  },
  {
    slug: "troca-de-fechaduras",
    icon: "lock",
    name: "Troca de fechaduras",
    shortDescription:
      "Troca e instalação de fechaduras residenciais e comerciais em Osasco, conforme o modelo da porta.",
    metaTitle: "Troca de Fechaduras em Osasco",
    metaDescription:
      "Troca e instalação de fechaduras residenciais e comerciais em Osasco. Consulte modelos, disponibilidade e atendimento.",
    heading: "Troca de fechaduras residenciais e comerciais em Osasco",
    introduction:
      "Fechaduras desgastadas, danificadas ou inadequadas podem comprometer o funcionamento e a segurança do acesso. O modelo existente e a estrutura da porta são avaliados antes da substituição.",
    highlights: [
      "Residências e comércios",
      "Avaliação da instalação",
      "Atendimento em Osasco",
    ],
    situations: [
      {
        title: "Fechadura danificada",
        description:
          "Substituição de mecanismos quebrados, desgastados ou que deixaram de funcionar corretamente.",
      },
      {
        title: "Mudança de imóvel",
        description:
          "Troca da fechadura para renovar o controle das chaves existentes.",
      },
      {
        title: "Melhoria do acesso",
        description:
          "Avaliação de modelos mais adequados para a porta e para a rotina do imóvel.",
      },
    ],
    benefits: [
      {
        title: "Verificação da porta",
        description:
          "A estrutura, as medidas e o modelo instalado são conferidos antes da troca.",
      },
      {
        title: "Orientação sobre modelos",
        description:
          "As alternativas compatíveis são apresentadas conforme a necessidade.",
      },
      {
        title: "Instalação cuidadosa",
        description:
          "O serviço considera alinhamento, funcionamento e acabamento da instalação.",
      },
    ],
    faq: [
      {
        question: "Preciso comprar a fechadura antes?",
        answer:
          "Não necessariamente. Envie fotos e medidas para receber orientação sobre os modelos compatíveis.",
      },
      {
        question: "É possível trocar apenas o cilindro?",
        answer:
          "Em alguns modelos, sim. O mecanismo precisa ser avaliado para verificar a melhor alternativa.",
      },
      {
        question: "Vocês atendem portas comerciais?",
        answer:
          "Sim. O atendimento inclui residências, lojas, escritórios e outros estabelecimentos, conforme o tipo de porta.",
      },
    ],
    relatedSlugs: [
      "troca-de-segredo",
      "abertura-de-portas",
      "copia-de-chaves",
    ],
  },
  {
    slug: "copia-de-chaves",
    icon: "key",
    name: "Cópia de chaves",
    shortDescription:
      "Cópias para diferentes modelos de chaves residenciais, comerciais e automotivas, conforme disponibilidade.",
    metaTitle: "Cópia de Chaves em Osasco",
    metaDescription:
      "Cópia de chaves residenciais, comerciais e automotivas em Osasco. Consulte modelos e disponibilidade diretamente pelo WhatsApp.",
    heading: "Cópia de chaves em Osasco para diferentes necessidades",
    introduction:
      "Ter uma chave reserva ajuda a evitar imprevistos e facilita o acesso de familiares, funcionários ou pessoas autorizadas. O modelo da chave é verificado antes da confirmação da cópia.",
    highlights: [
      "Chaves residenciais",
      "Chaves comerciais",
      "Consulta de modelos",
    ],
    situations: [
      {
        title: "Chave reserva",
        description:
          "Produção de uma cópia adicional para reduzir o risco de ficar sem acesso.",
      },
      {
        title: "Novos moradores ou funcionários",
        description:
          "Cópias para pessoas autorizadas a acessar a residência ou o estabelecimento.",
      },
      {
        title: "Chave desgastada",
        description:
          "Avaliação de chaves que apresentam desgaste ou dificuldade para movimentar a fechadura.",
      },
    ],
    benefits: [
      {
        title: "Verificação do modelo",
        description:
          "A chave é analisada para confirmar o tipo de lâmina e a disponibilidade.",
      },
      {
        title: "Produção precisa",
        description:
          "O corte considera as características do modelo apresentado.",
      },
      {
        title: "Orientação de uso",
        description:
          "Problemas de funcionamento podem indicar desgaste na chave ou na própria fechadura.",
      },
    ],
    faq: [
      {
        question: "Vocês fazem cópia de qualquer chave?",
        answer:
          "A disponibilidade varia conforme o perfil, a marca, o sistema e a necessidade de autorização.",
      },
      {
        question: "É possível copiar uma chave desgastada?",
        answer:
          "Depende do estado da chave. Em alguns casos, pode ser necessário avaliar a fechadura ou utilizar outra referência.",
      },
      {
        question: "Vocês fazem chaves automotivas?",
        answer:
          "Há atendimento para diferentes chaves automotivas, mas a compatibilidade precisa ser confirmada pelo modelo e ano do veículo.",
      },
    ],
    relatedSlugs: [
      "troca-de-segredo",
      "troca-de-fechaduras",
      "chaves-codificadas",
    ],
  },
  {
    slug: "troca-de-segredo",
    icon: "refresh",
    name: "Troca de segredo",
    shortDescription:
      "Alteração do segredo da fechadura para impedir o funcionamento das chaves antigas, quando o modelo permite.",
    metaTitle: "Troca de Segredo de Fechadura em Osasco",
    metaDescription:
      "Troca de segredo de fechaduras em Osasco para residências e estabelecimentos comerciais. Consulte a compatibilidade do mecanismo.",
    heading: "Troca de segredo de fechaduras em Osasco",
    introduction:
      "A troca de segredo pode renovar o controle de acesso sem substituir toda a fechadura. A possibilidade depende do modelo, do estado do mecanismo e das peças necessárias.",
    highlights: [
      "Renovação das chaves",
      "Residências e comércios",
      "Avaliação do mecanismo",
    ],
    situations: [
      {
        title: "Perda ou roubo de chave",
        description:
          "Alteração para impedir que as chaves anteriores continuem abrindo a fechadura.",
      },
      {
        title: "Mudança de moradores",
        description:
          "Renovação do acesso após locação, mudança ou troca de pessoas autorizadas.",
      },
      {
        title: "Controle de acesso comercial",
        description:
          "Atualização das chaves após mudanças na equipe ou na administração.",
      },
    ],
    benefits: [
      {
        title: "Aproveitamento da fechadura",
        description:
          "Quando compatível, o mecanismo principal pode permanecer instalado.",
      },
      {
        title: "Novas combinações",
        description:
          "As chaves anteriores deixam de funcionar após a alteração concluída.",
      },
      {
        title: "Avaliação de custo-benefício",
        description:
          "O profissional verifica se a troca de segredo ou a substituição completa é mais adequada.",
      },
    ],
    faq: [
      {
        question: "Toda fechadura permite trocar o segredo?",
        answer:
          "Não. A possibilidade varia conforme o modelo, o fabricante e o estado interno do mecanismo.",
      },
      {
        question: "As chaves antigas deixam de funcionar?",
        answer:
          "Sim. Após a troca do segredo, novas chaves passam a ser utilizadas.",
      },
      {
        question: "É melhor trocar o segredo ou a fechadura?",
        answer:
          "Depende do estado do mecanismo, da segurança desejada e do custo. A avaliação indicará a alternativa mais adequada.",
      },
    ],
    relatedSlugs: [
      "troca-de-fechaduras",
      "copia-de-chaves",
      "abertura-de-portas",
    ],
  },
]

export function getServiceBySlug(
  slug: string
): ServicePageData | undefined {
  return services.find((service) => service.slug === slug)
}