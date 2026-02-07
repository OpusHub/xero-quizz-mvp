// Quiz Types
export type Gender = 'masculinas' | 'femininas';

export type ArchetypeId =
    | 'classico_atemporal'
    | 'conquistador_noturno'
    | 'sofisticado_discreto'
    | 'esportivo_energetico'
    | 'romantico_sedutor'
    | 'moderno_urbano'
    | 'aventureiro_ousado';

export type TestVersion = 'A' | 'B' | 'C' | 'D';

export interface QuizAnswers {
    P0: string; // Gender
    P1: string; // Visual Vibe
    P2: string; // Olfactive Family
    P3: string[]; // Occasions (multiple)
    P4: string; // Budget
    P5: string; // Desired Perception
    P6: string; // Pain Point
    P7: string; // Email
}

export interface QuestionOption {
    id: string;
    label: string;
    subtitle?: string;
    emoji?: string;
    image?: string;
    arquetipo_weight?: Partial<Record<ArchetypeId, number>>;
    price_filter?: {
        min?: number;
        max?: number;
    };
}

export interface Question {
    id: keyof QuizAnswers;
    category?: string;
    title: string;
    subtitle?: string;
    type: 'single' | 'multiple' | 'email';
    options?: QuestionOption[];
}

// Archetype Types
export interface Archetype {
    id: ArchetypeId;
    name: string;
    emoji: string;
    description: string;
    families: string[];
    occasions: string[];
}

// Perfume Types
export interface Perfume {
    id: string;
    nome: string;
    marca: string;
    genero: 'M' | 'F' | 'U';
    arquetipo_match: ArchetypeId[];
    familias: string[];
    ocasioes: string[];
    intensidade: 'leve' | 'moderada' | 'forte';
    duracao_horas: number;
    preco_medio: number;
    link_afiliado: string;
    foto_url: string;
    notas_topo: string[];
    notas_coracao: string[];
    notas_fundo: string[];
    descricao_curta: string;
    confianca_score: number;
}

// Waitlist Types
export interface WaitlistSubmission {
    email: string;
    name: string;
    whatsapp: string;
    source: string;
    source_other?: string;
}

// Quiz Submission Types
export interface QuizSubmission {
    id: string;
    email: string;
    answers: QuizAnswers;
    arquetipo: ArchetypeId;
    assigned_version: TestVersion;
    created_at: Date;
    waitlist_data?: WaitlistSubmission;
    payment_status?: 'pending' | 'paid' | 'failed';
    is_vip?: boolean;
    vip_number?: number;
    waitlist_position?: number;
}

// API Response Types
export interface QuizCompleteResponse {
    success: boolean;
    version: TestVersion;
    arquetipo: ArchetypeId;
    submissionId: string;
    perfumes: Perfume[];
}

export interface WaitlistResponse {
    success: boolean;
    position?: number;
    vip_number?: number;
}
