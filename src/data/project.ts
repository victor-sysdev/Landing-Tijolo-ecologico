import type {
  NavItem,
  ProjectDocumentAsset,
  ScientificMetric,
  SectionAnchor,
  TeamMember,
} from '@/types';

export const PROJECT_IDENTITY = {
  acronym: 'PPS',
  title: 'PPS — Construindo um Futuro Mais Resistente',
  researchTitle: 'Tijolo Ecológico: Construindo um Futuro Mais Resistente',
  institution: 'Centro de Ensino SESI SENAI — Brasília (SIG DF)',
  startDate: '01/08/2024',
  year: '2026',
  events: ['FENIIC', 'Prêmio Criativos'] as readonly string[],
  sdgs: [6, 7, 8, 9, 11, 12, 15] as readonly number[],
} as const;

export const PRIMARY_NAVIGATION: readonly NavItem[] = [
  { label: 'Início', to: '/' },
  { label: 'Apoiar Pesquisa', to: '/apoiar' },
];

export const HOME_SECTION_ANCHORS: readonly SectionAnchor[] = [
  { id: 'hero', code: '00', label: 'Visão Geral' },
  { id: 'problema', code: '01', label: 'Problema' },
  { id: 'solucao', code: '02', label: 'Solução' },
  { id: 'metodologia', code: '03', label: 'Metodologia' },
  { id: 'resultados', code: '04', label: 'Resultados' },
  { id: 'pesquisa', code: '05', label: 'Pesquisa' },
  { id: 'galeria', code: '06', label: 'Galeria' },
  { id: 'equipe', code: '07', label: 'Equipe' },
  { id: 'apoiar', code: '08', label: 'Apoiar' },
];

export const VERIFIED_METRICS: readonly ScientificMetric[] = [
  {
    id: 'compressao',
    label: 'Resistência à Compressão',
    value: '8,79',
    unit: 'MPa',
    detail: 'Equivalente a 89,60 kgf/cm² no protótipo PPS ensaiado.',
    source: 'Poster Tijolo Ecologico - FENIIC.pdf',
  },
  {
    id: 'massa',
    label: 'Massa do Protótipo',
    value: '964',
    unit: 'g',
    detail: 'Bloco retangular de 19 cm × 8 cm com espessura de até 5 cm.',
    source: 'PLANO_DE_PESQUISA.pdf',
  },
  {
    id: 'umidade',
    label: 'Variação de Umidade (4 min)',
    value: '66,4% → 66,7%',
    detail: 'Sem absorção perceptível após 40 mL de água (Cerâmico: 67,4% → 69,4%).',
    source: 'PLANO_DE_PESQUISA.pdf / Labdisc',
  },
  {
    id: 'reaproveitamento',
    label: 'Insumo Plástico por Unidade',
    value: '15',
    unit: 'garrafas PET 1 L',
    detail: 'Combinadas a 500 mL de pó de brita e 500 mL de serragem.',
    source: 'PLANO_DE_PESQUISA.pdf',
  },
];

export const PROJECT_DOCUMENTS: readonly ProjectDocumentAsset[] = [
  {
    id: 'plano-pesquisa',
    title: 'Plano de Pesquisa',
    subtitle: 'Delimitação do problema, insumos, EPIs, procedimento experimental e ensaios.',
    href: '/assets/documentos/PLANO_DE_PESQUISA.pdf',
    pages: 7,
    sizeLabel: '177 KB · PDF',
  },
  {
    id: 'relatorio-completo',
    title: 'Relatório Técnico de Pesquisa',
    subtitle: 'Fundamentação teórica, ensaio mecânico de compressão, normas e cronograma.',
    href: '/assets/documentos/Tijolo_Ecologico_-1.pdf',
    pages: 34,
    sizeLabel: '7,45 MB · PDF',
  },
  {
    id: 'poster-feniic',
    title: 'Pôster Científico — FENIIC',
    subtitle: 'Síntese visual de metodologia, gráficos comparativos e propostas de fibras naturais.',
    href: '/assets/documentos/Poster Tijolo Ecologico - FENIIC.pdf',
    pages: 1,
    sizeLabel: '17,0 MB · PDF',
  },
];

export const PROJECT_TEAM: readonly TeamMember[] = [
  { name: 'Marcos Vinícius Rodrigues Soares', role: 'Estudante' },
  { name: 'Victor de Oliveira Merencio', role: 'Estudante' },
  { name: 'Vitória dos Santos Gonçalves', role: 'Estudante' },
  { name: 'Saulo Batista Ferreira', role: 'Orientador(a)' },
  { name: 'Milena Souza da Silva', role: 'Orientador(a)' },
  { name: 'Fábio Willian de Andrade Falcão', role: 'Coorientador(a)' },
  { name: 'Kaio Alencar Santiago Guedes', role: 'Coorientador(a)' },
];
