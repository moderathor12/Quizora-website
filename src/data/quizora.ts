export interface QuestionTypeSpec {
  id:
    | 'multiple_choice'
    | 'true_false'
    | 'multiple_select'
    | 'short_answer'
    | 'fill_in_the_blank'
    | 'matching_pairs'
    | 'ordering'
    | 'poll'
    | 'open_ended'
    | 'image_question';
  name: string;
  shortLabel: string;
  summary: string;
  constraint: string;
  samplePrompt: string;
  sampleNote: string;
}

export const QUIZORA_META = {
  version: '2.0.0',
  releaseDate: '2026-12-17',
  tagline: 'Create. Export. Play.',
  repoUrl: 'https://github.com/moderathor12/Quizora',
  releasesUrl: 'https://github.com/moderathor12/Quizora/releases',
  studioStack: 'Native Rust + Slint 1.9 + SQLite (WAL)',
  viewerStack: 'Native Rust + Slint 1.9 + SQLite (WAL)',
  viewerPlatform: 'Windows 10 (22H2+) & Windows 11 (x64)',
  setupArtifact: {
    filename: 'Quizora-2.0.0-Windows-x64-Setup.exe',
    size: '11.48 MB',
    type: 'Inno Setup Installer (x64)',
  },
  portableArtifact: {
    filename: 'Quizora-2.0.0-Windows-x64-Portable.zip',
    size: '12.53 MB',
    type: 'Portable ZIP (Studio 12.2 MB + Viewer 11.3 MB)',
  },
  languages: ['English (en)', 'Azerbaijani (az)'],
  themes: [
    { id: 'classic_blue', name: 'Classic Blue', bg: '#0F172A', accent: '#2459D6' },
    { id: 'midnight', name: 'Midnight', bg: '#090D16', accent: '#60A5FA' },
    { id: 'minimal_light', name: 'Minimal Light', bg: '#F8FAFC', accent: '#2459D6' },
    { id: 'neon', name: 'Neon', bg: '#0B1020', accent: '#22D3EE' },
    { id: 'classroom', name: 'Classroom', bg: '#1E293B', accent: '#16A34A' },
  ],
} as const;

export const QUESTION_TYPES: QuestionTypeSpec[] = [
  {
    id: 'multiple_choice',
    name: 'Multiple Choice',
    shortLabel: 'Single Answer',
    summary: 'Classic single-correct question with answer options, optional media, and option randomization.',
    constraint: '1 correct answer · Option randomization',
    samplePrompt: 'Which file extension packages a Quizora quiz and its media for offline playback?',
    sampleNote: 'Supports points, time limit, difficulty level, and answer explanation.',
  },
  {
    id: 'true_false',
    name: 'True / False',
    shortLabel: 'Binary Check',
    summary: 'Fast binary verification ideal for rapid classroom checks and warm-up rounds.',
    constraint: '2 states (True / False)',
    samplePrompt: 'Quizora Viewer requires an active internet connection to open a .quizx file.',
    sampleNote: 'Evaluates immediately with clear visual and text confirmation.',
  },
  {
    id: 'multiple_select',
    name: 'Multiple Select',
    shortLabel: 'Multi-Answer',
    summary: 'Select all correct answers from multiple options, with optional proportional partial credit.',
    constraint: 'Multi-select · Partial credit option',
    samplePrompt: 'Which media formats can be bundled inside a .quizx archive?',
    sampleNote: 'Studio lets authors toggle allowPartialCredit per question.',
  },
  {
    id: 'short_answer',
    name: 'Short Answer',
    shortLabel: 'Concise Text',
    summary: 'Direct text response evaluated against a list of accepted answers with normalization options.',
    constraint: 'Accepted answers · Case & whitespace rules',
    samplePrompt: 'Name the embedded relational database used by Quizora 2.0.',
    sampleNote: 'Supports caseSensitive and normalizeWhitespace matching flags.',
  },
  {
    id: 'fill_in_the_blank',
    name: 'Fill in the Blank',
    shortLabel: 'Blank Entry',
    summary: 'Prompt with ___ or {{blank}} evaluated against accepted answers.',
    constraint: 'Accepted answers · Case & whitespace rules',
    samplePrompt: 'Quizora Viewer stores session history locally using ___.',
    sampleNote: 'Supports caseSensitive and normalizeWhitespace matching flags.',
  },
  {
    id: 'matching_pairs',
    name: 'Matching Pairs',
    shortLabel: 'Pairwise Link',
    summary: 'Connect left-and-right pairs to test conceptual relationships.',
    constraint: 'Pairwise matching',
    samplePrompt: 'Match each Quizora component to its primary responsibility.',
    sampleNote: 'Great for vocabulary, definitions, historical dates, and formulas.',
  },
  {
    id: 'ordering',
    name: 'Ordering',
    shortLabel: 'Sequence',
    summary: 'Arrange items into their canonical sequence, with optional partial credit.',
    constraint: 'Ordered sequence · Partial credit option',
    samplePrompt: 'Order the Quizora offline workflow stages from start to finish.',
    sampleNote: 'Stores canonical zero-based correctPosition per item.',
  },
  {
    id: 'poll',
    name: 'Poll',
    shortLabel: 'Classroom Vote',
    summary: 'Collect classroom opinions or feedback with single or multiple selection support.',
    constraint: 'Single or multi-selection · Non-punitive',
    samplePrompt: 'Which topic should we review first in tomorrow’s session?',
    sampleNote: 'Supports allowMultipleSelections for flexible classroom polling.',
  },
  {
    id: 'open_ended',
    name: 'Open-ended',
    shortLabel: 'Free Response',
    summary: 'Extended written response with an optional grading rubric and character limit.',
    constraint: 'Optional rubric & max length',
    samplePrompt: 'Explain why local-first storage improves reliability in rural classrooms.',
    sampleNote: 'Authors can attach a grading rubric and maxLength constraint.',
  },
  {
    id: 'image_question',
    name: 'Image Question (Legacy)',
    shortLabel: 'v1.0 Compatibility',
    summary: 'Preserves full backward compatibility with .quizx v1.0 image-prompt multiple-choice questions.',
    constraint: 'v1.0 .quizx compatibility',
    samplePrompt: 'Identify the component highlighted in the Studio workspace diagram.',
    sampleNote: 'In Quizora 2.0, any of the 9 core question types can also attach media.',
  },
];

export const QUIZX_SECURITY_LIMITS = [
  { label: 'Max compressed archive', value: '500 MB' },
  { label: 'Max uncompressed size', value: '1 GB' },
  { label: 'Max archive entries', value: '1,000 files' },
  { label: 'Max compression ratio', value: '100:1 (>1 MB entries)' },
  { label: 'Max JSON payload', value: '10 MB (manifest / quiz)' },
  { label: 'Integrity check', value: 'SHA-256 (fail-closed)' },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'General',
    question: 'What is the difference between Quizora Studio and Quizora Viewer?',
    answer:
      'In Quizora 2.0.0, both Quizora Studio (quizora-studio.exe) and Quizora Viewer (quizora-viewer.exe) are independent native Windows desktop applications built with Rust and Slint. Studio is where you author, organize, and export quizzes as .quizx packages; Viewer is the dedicated offline classroom presentation player.',
  },
  {
    category: 'Offline & Privacy',
    question: 'Does Quizora require an account, login, or internet connection?',
    answer:
      'No. Quizora 2.0.0 is 100% offline-first. Both Studio and Viewer persist data locally in normalized SQLite databases (WAL mode) with zero accounts, telemetry, or cloud servers.',
  },
  {
    category: '.quizx Format',
    question: 'What is a .quizx file and is v1.0 still compatible?',
    answer:
      'A .quizx file is a standard ZIP-based, versioned quiz package containing manifest.json, quiz.json, and an assets/ directory for images, audio, and video. Quizora 2.0.0 preserves backward compatibility with v1.0 .quizx packages while adding SHA-256 verification and raw ZIP Central Directory pre-validation.',
  },
  {
    category: 'Quiz Creation',
    question: 'Which question types are supported in Quizora 2.0.0?',
    answer:
      'Quizora 2.0.0 supports 9 core question types — Multiple Choice, True/False, Multiple Select, Short Answer, Fill in the Blank, Matching Pairs, Ordering, Poll, and Open-ended — plus legacy Image Question compatibility for v1.0 .quizx packages.',
  },
  {
    category: 'Viewer & Gameplay',
    question: 'What presentation features does Quizora Viewer include?',
    answer:
      'Quizora Viewer includes a 16:9 presentation stage with Fullscreen (F11) mode, .quizx file picker and Windows shell file-association, live 250ms countdown timer, deterministic + time-bonus scoring, answer reveal with explanations, Results summary, ranked Leaderboard, and local SQLite session history.',
  },
  {
    category: 'Compatibility',
    question: 'What platforms does Quizora 2.0.0 support?',
    answer:
      'Quizora 2.0.0 targets Windows 10 (22H2+) x64 and Windows 11 x64, distributed as an Inno Setup installer (Quizora-2.0.0-Windows-x64-Setup.exe, 11.48 MB) and a Portable ZIP (Quizora-2.0.0-Windows-x64-Portable.zip, 12.53 MB). Note that release binaries are currently unsigned.',
  },
  {
    category: 'Installation & Updates',
    question: 'Where do I download Quizora 2.0.0?',
    answer:
      'Official Windows installer and portable builds are tracked on the Quizora GitHub Releases page, or you can build both native Rust + Slint binaries directly from the open source repository.',
  },
];
