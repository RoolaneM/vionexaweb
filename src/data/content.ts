/* -------------------------------------------------------------
 * Todo o conteúdo do site está neste ficheiro.
 * Para actualizar textos, contactos ou produtos, basta editar aqui.
 * Regra de estilo: português de Moçambique, frases curtas, sem travessões.
 * ----------------------------------------------------------- */

export const company = {
  name: 'BUDGETDEVELOP',
  legalName: 'BUDGETDEVELOP Lda',
  tagline: 'Tecnologia, infraestrutura e serviços digitais',
  email: 'comercial@budgetdevelop.co.mz',
  website: 'www.budgetdevelop.co.mz',
  phone: '+258 84 428 5695',
  whatsapp: '258844285695', // formato internacional, sem "+" nem espaços
  address: 'Maputo, Moçambique', // TODO: morada completa
};

export const mission =
  'Tornar a tecnologia acessível às empresas e instituições moçambicanas, com soluções fiáveis, seguras e pensadas para a nossa realidade.';
export const vision =
  'Ser o parceiro tecnológico em que as organizações moçambicanas confiam para crescer.';

export const differentiators = [
  {
    title: 'Uma equipa para tudo',
    text: 'A mesma equipa desenvolve o sistema, prepara o servidor e configura a rede. Quando algo falha, sabe exactamente a quem ligar.',
  },
  {
    title: 'Conhecemos o mercado local',
    text: 'Integramos M-Pesa e e-Mola, facturamos em meticais e damos suporte em português.',
  },
  {
    title: 'Sistemas já prontos',
    text: 'Temos produtos próprios para vários sectores. Adaptar um sistema que já funciona é mais rápido e mais barato do que começar do zero.',
  },
  {
    title: 'Segurança desde o primeiro dia',
    text: 'Cópias de segurança, acessos controlados e protecção de dados fazem parte de todos os projectos, não são um extra.',
  },
  {
    title: 'Serviços pagos em moeda estrangeira',
    text: 'Ajudamos a contratar e renovar subscrições, licenças e plataformas internacionais que exigem pagamento em dólares.',
  },
];

export const clientsLine =
  'Trabalhamos com profissionais independentes, startups, pequenas, médias e grandes empresas, instituições públicas e privadas e associações. Para a construção civil, a agricultura e a educação temos sistemas próprios.';

export type ServiceArea = {
  id: string;
  title: string;
  summary: string;
  /** Fotografia 16:9 (1280×720, WebP) em /public. Originais em /fotos-originais. */
  image: string;
  category: 'Desenvolvimento' | 'Infraestrutura' | 'Negócio';
  items: string[];
  note?: string;
};

export const services: ServiceArea[] = [
  {
    id: 'software', image: '/images/servicos/software.webp', category: 'Desenvolvimento',
    title: 'Software, aplicações e lojas online',
    summary: 'Sistemas de gestão, aplicações Web e móveis, lojas online e integração entre sistemas.',
    items: [
      'Sistemas de gestão (ERP e CRM): comercial, financeira, administrativa e escolar',
      'Aplicações Web e móveis para Android e iOS',
      'Plataformas SaaS',
      'Lojas online, catálogos digitais, encomendas e controlo de stock',
      'APIs e integração com os sistemas que já usa',
      'Manutenção e modernização de sistemas antigos',
      'Desenvolvimento à medida',
    ],
  },
  {
    id: 'ia', image: '/images/servicos/ia.webp', category: 'Desenvolvimento',
    title: 'Inteligência artificial e automação',
    summary: 'Atendimento automático no WhatsApp, assistentes virtuais e automação de tarefas repetitivas.',
    items: [
      'Atendimento automático no WhatsApp',
      'Assistentes virtuais para clientes e equipas internas',
      'Integração de inteligência artificial nos sistemas existentes',
      'Automação de processos administrativos',
      'Análise e tratamento de dados',
    ],
  },
  {
    id: 'cloud', image: '/images/servicos/cloud.webp', category: 'Infraestrutura',
    title: 'Cloud, servidores e alojamento',
    summary: 'Servidores, alojamento de sites e sistemas, domínios .co.mz, e-mail profissional e SSL.',
    items: [
      'Servidores VPS, dedicados e cloud',
      'Alojamento de sites, aplicações, bases de dados e WordPress',
      'Registo, renovação e transferência de domínios .co.mz, .mz e internacionais',
      'DNS, e-mail profissional com o domínio da empresa e certificados SSL',
      'Cópias de segurança, recuperação de dados e planos de contingência',
      'Migração e monitorização de servidores',
    ],
  },
  {
    id: 'devops', image: '/images/servicos/devops.webp', category: 'Infraestrutura',
    title: 'DevOps e administração de sistemas',
    summary: 'Publicação automática de aplicações, Docker, Kubernetes e gestão de servidores.',
    items: [
      'Publicação automática de aplicações (CI/CD)',
      'Docker e Kubernetes',
      'Administração de servidores Linux e Windows e de bases de dados',
      'Servidores Web, proxies e optimização de desempenho',
      'Ambientes separados para desenvolvimento, testes e produção',
    ],
  },
  {
    id: 'redes', image: '/images/servicos/redes.webp', category: 'Infraestrutura',
    title: 'Redes e cibersegurança',
    summary: 'Rede e Wi-Fi do escritório, ligação entre filiais, firewalls e auditorias de segurança.',
    items: [
      'Projecto e instalação de redes cabladas e Wi-Fi empresarial',
      'Routers, switches, access points, bastidores e cablagem estruturada',
      'VPN e ligação entre filiais e escritórios',
      'Configuração e gestão de firewalls',
      'Auditorias de segurança e reforço de servidores',
      'Gestão de acessos e protecção de aplicações Web',
      'Monitorização de ameaças e políticas de cópias de segurança',
      'Manutenção de equipamento informático',
    ],
  },
  {
    id: 'pagamentos', image: '/images/servicos/pagamentos.webp', category: 'Desenvolvimento',
    title: 'Integração de pagamentos',
    summary: 'M-Pesa, e-Mola e cartões no seu site, aplicação ou sistema de facturação.',
    items: [
      'M-Pesa e e-Mola em sites, aplicações e sistemas',
      'Pagamentos com cartão e gateways internacionais',
      'Facturação, cobranças e pagamentos recorrentes',
      'Integração com APIs financeiras e reconciliação automática',
    ],
    note: 'A BUDGETDEVELOP faz a integração técnica. O dinheiro é processado por bancos e operadores de pagamento licenciados.',
  },
  {
    id: 'internacionais', image: '/images/servicos/internacionais.webp', category: 'Negócio',
    title: 'Serviços digitais internacionais',
    summary: 'Subscrições, licenças, créditos e ferramentas online que só aceitam pagamento internacional.',
    items: [
      'Subscrições de produtividade, inteligência artificial, design, desenvolvimento e armazenamento',
      'Licenças de sistemas operativos e de software empresarial',
      'Contas empresariais e gestão de renovações',
      'Créditos, vouchers e gift cards de revendedores autorizados',
      'Configuração de pagamentos para publicidade digital',
      'Compra e renovação de alojamento, domínios e certificados SSL no estrangeiro',
      'Saldo digital em USD: em preparação, apenas através de parceiros financeiros autorizados',
    ],
  },
  {
    id: 'equipamentos', image: '/images/servicos/equipamentos.webp', category: 'Negócio',
    title: 'Equipamento e licenças',
    summary: 'Computadores, equipamento de rede, servidores, software e antivírus.',
    items: [
      'Computadores, periféricos, impressoras e acessórios',
      'Equipamento de rede e servidores',
      'Licenças de software, antivírus e soluções de segurança',
      'Encomendas por medida e intermediação com fornecedores',
    ],
  },
  {
    id: 'consultoria', image: '/images/servicos/consultoria.webp', category: 'Negócio',
    title: 'Consultoria, design e formação',
    summary: 'Planeamento tecnológico, identidade visual, marketing digital e formação de equipas.',
    items: [
      'Diagnóstico tecnológico e planeamento de projectos de TI',
      'Arquitectura de software e de cloud',
      'Digitalização de processos',
      'Identidade visual, logótipos, design gráfico e UI/UX',
      'Gestão de redes sociais e campanhas digitais',
      'Formação em programação, redes, sistemas, Docker, Kubernetes e DevOps',
    ],
  },
];

export type Product = { name: string; sector: string; description: string };

export const products: Product[] = [
  // TODO: detalhar as principais funcionalidades de cada produto
  { name: 'NexaSupport', sector: 'Atendimento', description: 'Plataforma de atendimento ao cliente com WhatsApp e inteligência artificial.' },
  { name: 'NexaPay', sector: 'Pagamentos', description: 'Pagamentos digitais e integração financeira para empresas.' },
  { name: 'NexaDeploy', sector: 'DevOps', description: 'Gestão e publicação automática de aplicações.' },
  { name: 'NexaObras', sector: 'Construção civil', description: 'Sistema de gestão para empresas de construção civil.' },
  { name: 'NexaAgro', sector: 'Agricultura', description: 'Plataforma de gestão para explorações agrícolas.' },
  { name: 'SIGE', sector: 'Educação', description: 'Sistema de gestão escolar.' },
];

export const process = [
  { title: 'Conversa inicial', text: 'Percebemos o que precisa. Se for útil, visitamos as suas instalações.' },
  { title: 'Proposta', text: 'Recebe por escrito a solução, o prazo e o orçamento.' },
  { title: 'Execução', text: 'Desenvolvemos, instalamos ou configuramos. Vai acompanhando e aprovando cada etapa.' },
  { title: 'Entrega e formação', text: 'Pomos tudo a funcionar e ensinamos a sua equipa a usar.' },
  { title: 'Acompanhamento', text: 'Continuamos disponíveis para manutenção, actualizações e novos pedidos.' },
];

export const engagementModels = [
  { title: 'Por projecto', text: 'Desenvolvimento, instalação ou consultoria com âmbito e preço definidos.' },
  { title: 'Subscrição', text: 'Mensal ou anual: alojamento, servidores, SaaS e serviços geridos.' },
  { title: 'Contrato de suporte', text: 'Assistência técnica e manutenção contínua.' },
  { title: 'Licença de produto', text: 'Os nossos sistemas por licença ou plano mensal.' },
  { title: 'Venda directa', text: 'Equipamento, licenças, domínios e produtos digitais.' },
  { title: 'Revenda', text: 'Produtos e serviços de fornecedores e parceiros.' },
];

export const faqs = [
  {
    q: 'Quanto custa um projecto?',
    a: 'Depende do que precisa. Depois da conversa inicial enviamos uma proposta por escrito, com prazo e orçamento.',
  },
  {
    q: 'Trabalham fora de Maputo?',
    a: 'Sim. Software, cloud e consultoria fazemos à distância para todo o país. Para redes e equipamento, combinamos a deslocação caso a caso.',
  },
  {
    q: 'Posso contratar só a manutenção de um sistema que já tenho?',
    a: 'Sim. Analisamos o sistema actual e propomos um contrato de suporte à medida.',
  },
  {
    q: 'Os vossos produtos já estão disponíveis?',
    a: 'Sim, todos. Pode usá-los por licença, por subscrição mensal ou com adaptações à sua organização. Peça uma demonstração.',
  },
  {
    q: 'Como pago serviços internacionais através da BUDGETDEVELOP?',
    a: 'Tratamos da compra de subscrições, licenças e créditos em plataformas estrangeiras. Os pagamentos passam por parceiros e meios de pagamento habilitados.',
  },
  {
    q: 'A BUDGETDEVELOP é uma instituição financeira?',
    a: 'Não. Nos pagamentos fazemos apenas a integração técnica. Câmbio, saldo digital, custódia ou transferência de fundos só são prestados através de parceiros licenciados, conforme as autorizações exigidas em Moçambique, nomeadamente pelo Banco de Moçambique.',
  },
];

/* Anúncio da mudança de nome (secção Sobre) */
export const rebrand = {
  label: 'Novidade',
  title: 'A Vionexa agora é BUDGETDEVELOP',
  previousName: 'Vionexa',
  newName: 'BUDGETDEVELOP',
  marketTime: '3 anos e 11 meses',
  text:
    'Depois de 3 anos e 11 meses no mercado como Vionexa, passámos a chamar-nos BUDGETDEVELOP. Mudou o nome; a equipa, os serviços e o compromisso com os nossos clientes continuam os mesmos.',
};
