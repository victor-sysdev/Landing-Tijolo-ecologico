export type MediaCategory = 'coleta-pet' | 'fabricacao' | 'prototipos' | 'testes';

export interface ResponsiveSource {
  readonly width: number;
  readonly src: string;
}

export interface ProjectImageAsset {
  readonly id: string;
  readonly category: MediaCategory;
  readonly title: string;
  readonly alt: string;
  readonly src: string;
  readonly srcSet?: readonly ResponsiveSource[];
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  readonly featuredIn?: readonly ('hero' | 'methodology' | 'results' | 'gallery')[];
}

export interface ProjectDocumentAsset {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly href: string;
  readonly pages: number;
  readonly sizeLabel: string;
}

export interface ScientificMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly unit?: string;
  readonly detail: string;
  readonly source: string;
}

export interface TeamMember {
  readonly name: string;
  readonly role: 'Estudante' | 'Orientador(a)' | 'Coorientador(a)';
}

export interface NavItem {
  readonly label: string;
  readonly to: string;
}

export interface SectionAnchor {
  readonly id: string;
  readonly code: string;
  readonly label: string;
}
