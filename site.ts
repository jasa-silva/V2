export const CONTACT_EMAIL = "geral@metal-axis.com";
export const SITE_NAME = "MetalAxis";

export const NAV = [
  { href: "/#inicio", label: "Início" },
  { href: "/#empresa", label: "Quem Somos" },
  { href: "/#areas", label: "Onde atuamos" },
  { href: "/#reforco", label: "Reforço externo" },
  { href: "/#recrutamento", label: "Recrutamento" },
  { href: "/#especialidades", label: "Especialidades" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export const PROFESSIONS = [
  "Soldador",
  "Caldeireiro",
  "Tubista",
  "Serralheiro",
  "Electricista",
  "Pintor industrial",
  "Decapador",
] as const;

export const AREAS = [
  {
    title: "Construção naval", image: "/images/naval.webp", alt: "Casco de navio em construção numa doca seca",
    detail: "A construção de embarcações envolve o planeamento e a execução de trabalhos especializados, com a montagem e integração de componentes e estruturas, sempre com foco na resistência, na segurança e na qualidade do trabalho.",
    support: "Reforço de equipas de estaleiro com soldadores, caldeireiros, tubistas e serralheiros, para trabalhos de fabrico, montagem e integração de estruturas e sistemas a bordo.",
  },
  {
    title: "Reparação naval", image: "/images/reparacao.webp", alt: "Trabalhos de reparação no casco de uma embarcação",
    detail: "Intervenções de reparação e manutenção de embarcações, com correção de danos e desgaste e recuperação de componentes, numa vertente corretiva e também preventiva.",
    support: "Disponibilização de profissionais para operações de reparação e manutenção, incluindo soldadura, caldeiraria e tubagem, ajustada ao âmbito e à duração da intervenção.",
  },
  {
    title: "Construção civil", image: "/images/civil.webp", alt: "Estrutura metálica de um edifício em construção",
    detail: "Apoio a obras de diferentes dimensões, incluindo estruturas e componentes metálicos, num trabalho técnico realizado em equipa e coordenado com o plano de obra.",
    support: "Reforço das frentes de obra com profissionais de serralharia, soldadura e montagem de estruturas metálicas, em articulação com o planeamento e a coordenação do cliente.",
  },
  {
    title: "Metalomecânica & estruturas", image: "/images/metalo.webp", alt: "Oficina de metalomecânica com estruturas de aço",
    detail: "Transformação e trabalho de metais em peças, componentes e estruturas destinados a aplicações industriais e de construção.",
    support: "Profissionais de soldadura, caldeiraria, tubagem, eletricidade, decapagem e pintura industrial para apoiar processos de fabrico, preparação, montagem e acabamento.",
  },
] as const;

export const SPECIALTIES = [
  { area: "Soldadura", role: "Soldador", icon: "flame", text: "Execução de uniões soldadas em peças, equipamentos e estruturas metálicas, de acordo com os materiais, espessuras, procedimentos e requisitos definidos para cada trabalho.", tasks: ["Preparação e limpeza das juntas antes da soldadura", "Execução de soldaduras em chapas, perfis, tubagens e conjuntos metálicos", "Leitura de indicações, desenhos e instruções de trabalho", "Verificação visual do acabamento e correção de imperfeições"], contexts: "Construção e reparação naval, metalomecânica, fabrico e montagem de estruturas." },
  { area: "Caldeiraria", role: "Caldeireiro", icon: "layers", text: "Transformação de chapa e componentes metálicos através de operações de traçagem, corte, conformação e montagem, respeitando medidas e geometrias definidas.", tasks: ["Interpretação de desenhos técnicos e cotas", "Traçagem, marcação e preparação de chapas", "Corte, quinagem, curvatura e ajuste de componentes", "Montagem e alinhamento de peças e conjuntos metálicos"], contexts: "Estaleiros navais, oficinas de fabrico, manutenção industrial e construção metálica." },
  { area: "Tubagem", role: "Tubista", icon: "pipe", text: "Preparação e montagem de linhas de tubagem e respetivos acessórios, assegurando o alinhamento, a compatibilidade dos componentes e a instalação de acordo com os desenhos e requisitos do projeto.", tasks: ["Medição, corte e preparação de tubos", "Montagem de flanges, válvulas, suportes e acessórios", "Alinhamento e ajuste de troços e conjuntos", "Apoio à instalação e verificação das linhas montadas"], contexts: "Instalações industriais, sistemas de bordo, manutenção e projetos de tubagem." },
  { area: "Serralharia", role: "Serralheiro", icon: "wrench", text: "Fabrico, montagem e reparação de elementos e estruturas metálicas, desde componentes simples a conjuntos de maior dimensão.", tasks: ["Leitura de desenhos e preparação de materiais", "Corte, furação, rebarbagem e acabamento de peças", "Montagem e fixação de estruturas e componentes", "Ajuste, alinhamento e reparação de elementos metálicos"], contexts: "Construção civil, estruturas metálicas, metalomecânica e manutenção." },
  { area: "Eletricidade", role: "Electricista", icon: "zap", text: "Instalação, ligação, manutenção e verificação de sistemas e componentes elétricos, dentro das qualificações, autorizações e âmbito definidos para cada projeto.", tasks: ["Passagem e organização de cabos e caminhos de cabos", "Montagem e ligação de equipamentos e componentes", "Apoio à manutenção e identificação de anomalias", "Verificações e ensaios de acordo com os procedimentos aplicáveis"], contexts: "Instalações industriais, equipamentos, edifícios e sistemas elétricos de apoio à operação." },
  { area: "Decapagem", role: "Decapador", icon: "wind", text: "Preparação de superfícies através de processos de decapagem e projeção de abrasivos, removendo ferrugem, carepas, revestimentos antigos e outros contaminantes antes do tratamento seguinte.", tasks: ["Preparação e proteção da área de trabalho", "Seleção e utilização do abrasivo adequado ao processo", "Decapagem de superfícies metálicas e componentes", "Verificação visual da preparação antes do revestimento"], contexts: "Reparação naval, manutenção industrial, estruturas metálicas e preparação anticorrosiva." },
  { area: "Pintura industrial", role: "Pintor industrial", icon: "brush", text: "Preparação e aplicação de sistemas de pintura e revestimentos de proteção, contribuindo para a durabilidade, resistência à corrosão e acabamento das superfícies.", tasks: ["Preparação, limpeza e mascaramento das superfícies", "Mistura e preparação dos produtos conforme ficha técnica", "Aplicação de primários, camadas intermédias e acabamentos", "Verificação do aspeto e uniformidade do revestimento aplicado"], contexts: "Estruturas metálicas, indústria, equipamentos e construção e reparação naval." },
] as const;

export const MARQUEE = ["Metalomecânica", "Construção naval", "Reparação naval", "Estruturas metálicas", "Reforço técnico"] as const;

/** Número WhatsApp oficial, apenas dígitos com indicativo. */
export const WHATSAPP_NUMBER = "351963261601";
export const WHATSAPP_DISPLAY = "+351 963 261 601";
export const PROPOSAL_WHATSAPP_INTRO = "Olá, MetalAxis. Gostaria de solicitar uma proposta empresarial para reforço de equipa.";
export const PROPOSAL_WHATSAPP_TEXT = PROPOSAL_WHATSAPP_INTRO + "\n\nEmpresa: \nÁrea de atuação: \nProfissões e número de profissionais: \nLocal e duração prevista: \n\nObrigado.";

export function whatsappHref(number: string = WHATSAPP_NUMBER, text: string = PROPOSAL_WHATSAPP_TEXT): string | null {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export const MEETING_WHATSAPP_TEXT = "Olá, MetalAxis. Gostaria de agendar uma reunião para conhecer os vossos serviços de reforço de equipas.\n\nEmpresa: \nDisponibilidade (dia e hora): \n\nObrigado.";

/** Certificado IMPIC (dados do PDF fornecido pelo cliente). */
export const IMPIC_CERTIFICATE = {
  title: "IMPIC — Certificado de empreiteiro de obras públicas",
  number: "159641-PUB",
  registeredOn: "19/09/2026",
  holder: "JUNIO BANDEIRA UNIP LDA",
  pdfUrl: "/docs/certificado-impic.pdf",
} as const;
