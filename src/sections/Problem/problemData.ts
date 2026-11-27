import ods6Icon from '@/assets/ods-6.svg';
import ods7Icon from '@/assets/ods-7.svg';
import ods8Icon from '@/assets/ods-8.svg';
import ods9Icon from '@/assets/ods-9.svg';
import ods11Icon from '@/assets/ods-11.svg';
import ods12Icon from '@/assets/ods-12.svg';
import ods15Icon from '@/assets/ods-15.svg';
import brickKilnImg from '@/assets/problem-brick-kiln.webp';
import petPollutionImg from '@/assets/problem-pet-pollution.webp';

export interface DocumentaryPhotoSpec {
  readonly id: string;
  readonly figCode: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption: string;
  readonly sourceTag: string;
  readonly attribution: string;
  readonly licenseLabel: string;
}

export interface SdgAlignmentItem {
  readonly number: number;
  readonly code: string;
  readonly name: string;
  readonly iconSrc: string;
  readonly iconAlt: string;
  readonly ppsRelation: string;
}

export const PROBLEM_DOCUMENTARY_PHOTOS: {
  readonly petPollution: DocumentaryPhotoSpec;
  readonly brickKiln: DocumentaryPhotoSpec;
} = {
  petPollution: {
    id: 'pet-pollution',
    figCode: 'FIG. 01',
    src: petPollutionImg,
    width: 1440,
    height: 1078,
    alt: 'Garrafas PET descartadas flutuando entre a vegetação marginal de um curso de água',
    caption: 'Garrafas PET dispersas em curso d’água — passivo urbano que compromete drenagem e ecossistemas.',
    sourceTag: 'DOC. AMBIENTAL // POLUIÇÃO PLÁSTICA',
    attribution: 'Foto: Ivan Radic · Wikimedia Commons',
    licenseLabel: 'CC BY 2.0',
  },
  brickKiln: {
    id: 'brick-kiln',
    figCode: 'FIG. 02',
    src: brickKilnImg,
    width: 1200,
    height: 800,
    alt: 'Pilhas de tijolos de argila secando ao ar livre diante de chaminé de forno cerâmico emitindo fumaça',
    caption: 'Pilhas de tijolos de argila e chaminé de queima em olaria convencional.',
    sourceTag: 'DOC. PRODUTIVO // CERÂMICA VERMELHA',
    attribution: 'Foto: Frameofashik · Wikimedia Commons',
    licenseLabel: 'CC BY-SA 4.0',
  },
};

export const VERIFIED_SDGS: readonly SdgAlignmentItem[] = [
  {
    number: 6,
    code: 'ODS 06',
    name: 'Água Potável e Saneamento',
    iconSrc: ods6Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 6 — Água Potável e Saneamento',
    ppsRelation:
      'Reduz o acúmulo de garrafas PET que obstruem bueiros, agravam enchentes e contaminam corpos hídricos.',
  },
  {
    number: 7,
    code: 'ODS 07',
    name: 'Energia Acessível e Limpa',
    iconSrc: ods7Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 7 — Energia Acessível e Limpa',
    ppsRelation:
      'Dispensa a queima contínua em fornos cerâmicos e favorece o desempenho térmico nas edificações.',
  },
  {
    number: 8,
    code: 'ODS 08',
    name: 'Trabalho Decente e Crescimento Econômico',
    iconSrc: ods8Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 8 — Trabalho Decente e Crescimento Econômico',
    ppsRelation:
      'Valoriza cadeias locais de coleta, triagem e reaproveitamento de resíduos recicláveis.',
  },
  {
    number: 9,
    code: 'ODS 09',
    name: 'Indústria, Inovação e Infraestrutura',
    iconSrc: ods9Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 9 — Indústria, Inovação e Infraestrutura',
    ppsRelation:
      'Propõe alternativa tecnológica na construção civil com reuso de PET, pó de brita e serragem.',
  },
  {
    number: 11,
    code: 'ODS 11',
    name: 'Cidades e Comunidades Sustentáveis',
    iconSrc: ods11Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 11 — Cidades e Comunidades Sustentáveis',
    ppsRelation:
      'Direciona resíduos plásticos e madeireiros de aterros para blocos resistentes e impermeáveis.',
  },
  {
    number: 12,
    code: 'ODS 12',
    name: 'Consumo e Produção Responsáveis',
    iconSrc: ods12Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 12 — Consumo e Produção Responsáveis',
    ppsRelation:
      'Promove a economia circular ao substituir parte da demanda extrativa por insumos reaproveitados.',
  },
  {
    number: 15,
    code: 'ODS 15',
    name: 'Vida Terrestre',
    iconSrc: ods15Icon,
    iconAlt: 'Símbolo oficial da ONU para o ODS 15 — Vida Terrestre',
    ppsRelation:
      'Diminui a pressão pela extração de argila, preservando solos, vegetação ciliar e habitats.',
  },
];
