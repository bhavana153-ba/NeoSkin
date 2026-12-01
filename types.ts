
export interface JournalEntry {
  date: string;
  image: string;
  notes: string;
  aiAnalysis: string;
}

export interface User {
  name: string;
  email: string;
  dob?: string;
  skinProfile?: SkinAnalysisResult;
  skinJournal?: JournalEntry[];
  trackedRoutine?: TrackedWeeklySkincareRoutine | null;
}

export interface SkinCondition {
  condition: string;
  confidence: number;
  severity: 'Mild' | 'Moderate' | 'Severe' | string;
  location: {
    x: number;
    y: number;
  };
}

export interface SkinAnalysisResult {
  conditions: SkinCondition[];
  overallAssessment: string;
  skinType: string;
  skinTone: string;
  primaryConcernDeepDive?: {
    concern: string;
    description: string;
    potentialCauses: string[];
    lifestyleTips: string[];
  };
}

export interface Remedy {
  name: string;
  description: string;
  visual?: string;
}

export interface SkinRemedies {
  ayurvedic: Remedy[];
  modern: Remedy[];
  generalAdvice: string[];
}

export interface SkincareRoutineStep {
  step: number;
  productType: string;
  instructions: string;
}

export interface SkincareRoutine {
  morning: SkincareRoutineStep[];
  evening: SkincareRoutineStep[];
}

export interface ProductAnalysisResult {
  productName: string;
  keyIngredients: {
    name: string;
    benefit: string;
  }[];
  usageInstructions: string;
  suitableFor: string;
  potentialFlags: {
    type: 'warning' | 'info';
    message: string;
  }[];
  ecoFriendlyAlternatives: {
    productType: string;
    reason: string;
  }[];
}

export interface DailyRoutine {
  morning: SkincareRoutineStep[];
  evening: SkincareRoutineStep[];
  dailyTip?: string;
}

export interface WeeklySkincareRoutine {
  weeklyFocus: string;
  monday: DailyRoutine;
  tuesday: DailyRoutine;
  wednesday: DailyRoutine;
  thursday: DailyRoutine;
  friday: DailyRoutine;
  saturday: DailyRoutine;
  sunday: DailyRoutine;
}

export type StepStatus = 'pending' | 'completed' | 'skipped';

export interface TrackedSkincareRoutineStep extends SkincareRoutineStep {
  status: StepStatus;
}

export interface TrackedDailyRoutine {
  morning: TrackedSkincareRoutineStep[];
  evening: TrackedSkincareRoutineStep[];
  dailyTip?: string;
}

export interface TrackedWeeklySkincareRoutine {
  weeklyFocus: string;
  monday: TrackedDailyRoutine;
  tuesday: TrackedDailyRoutine;
  wednesday: TrackedDailyRoutine;
  thursday: TrackedDailyRoutine;
  friday: TrackedDailyRoutine;
  saturday: TrackedDailyRoutine;
  sunday: TrackedDailyRoutine;
}

export interface ProductRecommendation {
  productType: string;
  reason: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  citations?: {
    uri: string;
    title: string;
  }[];
}

declare global {
  interface MediaTrackCapabilities {
    zoom?: { max: number; min: number; step: number };
    brightness?: { max: number; min: number; step: number };
    contrast?: { max: number; min: number; step: number };
    torch?: boolean;
  }

  interface MediaTrackSettings {
    zoom?: number;
    brightness?: number;
    contrast?: number;
    torch?: boolean;
  }

  interface MediaTrackConstraintSet {
    zoom?: number;
    brightness?: number;
    contrast?: number;
    torch?: boolean;
  }

  interface SpeechRecognitionEvent extends Event {
    readonly results: SpeechRecognitionResultList;
  }

  interface SpeechRecognitionResultList {
    readonly [index: number]: SpeechRecognitionResult;
    readonly length: number;
  }

  interface SpeechRecognitionResult {
    readonly [index: number]: SpeechRecognitionAlternative;
    readonly isFinal: boolean;
    readonly length: number;
  }

  interface SpeechRecognitionAlternative {
    readonly transcript: string;
    readonly confidence: number;
  }

  type SpeechRecognitionErrorCode =
    | 'no-speech'
    | 'aborted'
    | 'audio-capture'
    | 'network'
    | 'not-allowed'
    | 'service-not-allowed'
    | 'bad-grammar'
    | 'language-not-supported';

  interface SpeechRecognitionErrorEvent extends Event {
    readonly error: SpeechRecognitionErrorCode;
    readonly message: string;
  }

  interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    onend: (() => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    onresult: ((event: SpeechRecognitionEvent) => void) | null;
    start(): void;
    stop(): void;
  }

  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    SpeechRecognition?: { new (): SpeechRecognition };
    webkitSpeechRecognition?: { new (): SpeechRecognition };
    aistudio?: AIStudio;
  }
}
