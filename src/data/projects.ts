import projectImages from './projectImages';

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  fullDescription: string;
  tech: string[];
  link: string;
  image: string;
  i18nKey?: string;
}

export const projects: Project[] = [
  {
    id: '01',
    slug: 'central-malvada',
    name: 'Central Malvada',
    category: 'Aplicação Web',
    description: 'Aplicação web para a Central Malvada, fã-clube da banda Malvada, com foco em uma estética editorial e fotográfica.',
    fullDescription: 'Desenvolvimento de uma aplicação web dedicada ao fã-clube da banda Malvada. O projeto prioriza uma interface com forte presença fotográfica e tipografia cuidada, transmitindo a identidade da banda e oferecendo uma experiência imersiva aos fãs.',
    tech: ['React', 'Vite'],
    link: 'https://central-malvada.vercel.app',
    image: projectImages.central_malvada,
  },
  {
    id: '02',
    slug: 'nexus-geo-enterprise',
    name: 'Nexus Geo Enterprise',
    category: 'Plataforma Web',
    description: 'Plataforma de inteligência comercial e agro com painel de controle, mapas interativos e assistente de IA integrado.',
    fullDescription: 'Criação de uma interface complexa para uma plataforma de inteligência voltada ao setor agro e comercial. O sistema inclui um painel de controle, integração com mapas interativos e um assistente de IA — exigindo forte foco em UX para organizar grandes volumes de dados de forma acessível.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://nexus-geo-enterprise.vercel.app',
    image: projectImages.nexus_geo_enterprise,
  },
  {
    id: '03',
    slug: 'edinho-cambio',
    name: 'Edinho Câmbio',
    category: 'Landing Page',
    i18nKey: 'projects.edinho.desc',
    description: 'Landing page para a Edinho Câmbio, oficina em Mogi das Cruzes, com fotos reais e acesso direto ao WhatsApp.',
    fullDescription: 'Landing page para a Edinho Câmbio, oficina localizada em Mogi das Cruzes. O projeto apresenta o atendimento relacionado a câmbio automotivo por meio de fotos reais, avaliações e informações de contato, com acesso direto ao WhatsApp e ao mapa.',
    tech: [], 
    link: 'https://edinhocambio.vercel.app',
    image: projectImages.edinho_cambio,
  },
  {
    id: '04',
    slug: 'termisim',
    name: 'TermiSim',
    category: 'Experiência Interativa',
    description: 'Simulador narrativo interativo e visual novel em estilo cyberpunk.',
    fullDescription: 'Um projeto experimental que une narrativa, design e código. O TermiSim é uma visual novel jogável no navegador, ambientada em um universo cyberpunk. A interface imita um terminal imersivo, utilizando SVG para animações visuais e JavaScript nativo para o motor narrativo.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SVG'],
    link: 'https://alianamoraes.github.io/TermiSim/',
    image: projectImages.termisim,
  },
  {
    id: '05',
    slug: 'page-valorant',
    name: 'Page Valorant',
    category: 'Landing Page',
    description: 'Landing page responsiva para uma proposta de mentoria de eSports, com foco em interface e alternância de tema.',
    fullDescription: 'Desenvolvimento de uma landing page para uma proposta de mentoria no cenário de eSports (Valorant). O projeto inclui validação de formulários dinâmica, responsividade e implementação de alternância de tema (dark/light mode).',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://alianamoraes.github.io/PageValorant/',
    image: projectImages.page_valorant,
  },
  {
    id: '06',
    slug: 'jogo-da-velha',
    name: 'Jogo da Velha',
    category: 'Interface Web',
    description: 'Jogo da velha com interface web, incluindo partidas entre pessoas e contra o computador.',
    fullDescription: 'Recriação do clássico jogo da velha com foco em lógica e interface do usuário. O jogo permite partidas locais (Player vs Player) e inclui um algoritmo para partidas contra o computador.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://alianamoraes.github.io/JogodaVelha/',
    image: projectImages.jogo_da_velha,
  },
  {
    id: '07',
    slug: 'viora-studio',
    name: 'Viora Studio',
    category: 'Aplicação Web',
    i18nKey: 'projects.viora.desc',
    description: 'Aplicação em desenvolvimento voltada à conversão de conteúdos digitais com interface acessível.',
    fullDescription: 'Viora Studio é uma aplicação em desenvolvimento voltada à conversão de conteúdos digitais. O projeto reúne uma interface acessível e recursos para trabalhar com diferentes formatos de mídia. Algumas funcionalidades ainda estão sendo implementadas e testadas.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    link: 'https://viorastudio.onrender.com',
    image: projectImages.viora_studio,
  }
];
