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
  viewerPlatform: 'Windows 10 (22H2+) & Windows 11',
  setupArtifact: {
    filename: 'Quizora-2.0.0-Windows-x64-Setup.exe',
    size: '11.48 MB',
    type: 'Windows Installer',
  },
  portableArtifact: {
    filename: 'Quizora-2.0.0-Windows-x64-Portable.zip',
    size: '12.53 MB',
    type: 'Portable ZIP (No installation needed)',
  },
  themes: [
    { id: 'classic_blue', name: 'Classic Blue', bg: '#0F172A', accent: '#FFFFFF' },
    { id: 'midnight', name: 'Midnight', bg: '#080D19', accent: '#60A5FA' },
    { id: 'minimal_light', name: 'Minimal Light', bg: '#F8FAFC', accent: '#0F172A' },
    { id: 'neon', name: 'Neon', bg: '#0B1020', accent: '#60A5FA' },
    { id: 'classroom', name: 'Classroom', bg: '#1E293B', accent: '#22C55E' },
  ],
} as const;

export const QUESTION_TYPES: QuestionTypeSpec[] = [
  {
    id: 'multiple_choice',
    name: 'Multiple Choice',
    shortLabel: 'Single Answer',
    summary: 'Ask a question with several choices and one correct answer. Shuffle options automatically if you like.',
    constraint: '1 correct answer',
    samplePrompt: 'Which file format lets you save a quiz from Studio and open it in Viewer?',
    sampleNote: 'Add points, a timer, difficulty level, and an explanation for students.',
  },
  {
    id: 'true_false',
    name: 'True / False',
    shortLabel: 'Quick Check',
    summary: 'Great for fast classroom warm-ups, fact checks, and quick comprehension reviews.',
    constraint: 'True or False',
    samplePrompt: 'Quizora Viewer needs an active Wi-Fi connection to open a .quizx file.',
    sampleNote: 'Gives students immediate confirmation after they answer.',
  },
  {
    id: 'multiple_select',
    name: 'Multiple Select',
    shortLabel: 'Multi-Answer',
    summary: 'Let students choose more than one correct answer, with optional partial credit.',
    constraint: 'Multiple correct answers',
    samplePrompt: 'Which types of media can you include inside a Quizora quiz?',
    sampleNote: 'Choose whether partially correct answers earn proportional points.',
  },
  {
    id: 'short_answer',
    name: 'Short Answer',
    shortLabel: 'Written Answer',
    summary: 'Students type a brief answer that is checked against the accepted answers you define.',
    constraint: 'Flexible text matching',
    samplePrompt: 'What is the name of the Quizora app used to present quizzes in class?',
    sampleNote: 'You can ignore capitalization and extra spaces automatically.',
  },
  {
    id: 'fill_in_the_blank',
    name: 'Fill in the Blank',
    shortLabel: 'Complete the Sentence',
    summary: 'Create sentences with a missing word or phrase for students to complete.',
    constraint: 'Accepted answers',
    samplePrompt: 'Quizzes created in Quizora Studio are saved as ___ files.',
    sampleNote: 'Ideal for vocabulary, formulas, and key definitions.',
  },
  {
    id: 'matching_pairs',
    name: 'Matching Pairs',
    shortLabel: 'Match Items',
    summary: 'Have students connect related terms, definitions, dates, or concepts.',
    constraint: 'Pairwise matching',
    samplePrompt: 'Match each Quizora tool with what it helps you do.',
    sampleNote: 'Great for language learning, science terms, and history reviews.',
  },
  {
    id: 'ordering',
    name: 'Ordering',
    shortLabel: 'Put in Order',
    summary: 'Ask students to arrange steps, events, or numbers into the right sequence.',
    constraint: 'Step-by-step order',
    samplePrompt: 'Put the steps for running a classroom quiz in order.',
    sampleNote: 'Supports optional partial credit for partially correct sequences.',
  },
  {
    id: 'poll',
    name: 'Poll',
    shortLabel: 'Classroom Vote',
    summary: 'Gather class opinions or check confidence levels without grading right or wrong.',
    constraint: 'Single or multiple choice',
    samplePrompt: 'Which topic should we review together before Friday’s test?',
    sampleNote: 'Allow students to pick one option or vote for several.',
  },
  {
    id: 'open_ended',
    name: 'Open-ended',
    shortLabel: 'Free Response',
    summary: 'Invite thoughtful written responses with an optional grading guide and length limit.',
    constraint: 'Optional grading guide',
    samplePrompt: 'In your own words, why do cells need mitochondria?',
    sampleNote: 'Includes an optional rubric note for teachers.',
  },
  {
    id: 'image_question',
    name: 'Image Question',
    shortLabel: 'Visual Prompt',
    summary: 'Pair an image with multiple-choice options — also keeps older Quizora 1.0 quiz files working.',
    constraint: 'Image + choices',
    samplePrompt: 'Which part of the plant cell is highlighted in the picture?',
    sampleNote: 'In Quizora 2.0, you can also attach images, audio, or video to any question type.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Getting Started',
    question: 'What is the difference between Quizora Studio and Quizora Viewer?',
    answer:
      'Quizora Studio is where you create, edit, and organize your quizzes. Quizora Viewer is the presentation app you use to open and run those quizzes in front of your class.',
  },
  {
    category: 'Offline Use',
    question: 'Can I use Quizora without an internet connection?',
    answer:
      'Yes. Both Quizora Studio and Quizora Viewer are desktop apps that work completely offline on Windows. You do not need Wi-Fi, an account, or a sign-in to create or present quizzes.',
  },
  {
    category: '.quizx Files',
    question: 'What is a .quizx file?',
    answer:
      'A .quizx file is Quizora’s quiz file format. When you finish creating a quiz in Quizora Studio, you save it as a single .quizx file that includes your questions, images, audio, and video—ready to copy to a USB drive or open directly in Quizora Viewer.',
  },
  {
    category: 'Creating Quizzes',
    question: 'What kinds of questions can I create?',
    answer:
      'Quizora includes 9 core question types—Multiple Choice, True/False, Multiple Select, Short Answer, Fill in the Blank, Matching Pairs, Ordering, Poll, and Open-ended—plus full support for older Image Question files.',
  },
  {
    category: 'Presenting',
    question: 'How does presenting a quiz in class work?',
    answer:
      'Open any .quizx file in Quizora Viewer, switch to fullscreen (F11) on your classroom screen or projector, and guide students through each question with a live countdown timer, instant answer reveal, explanations, and a final leaderboard.',
  },
  {
    category: 'Compatibility',
    question: 'Which computers can run Quizora?',
    answer:
      'Quizora 2.0.0 runs on Windows 10 (22H2 or newer) and Windows 11 (64-bit). You can choose between a standard Windows installer or a portable ZIP package that runs without installation.',
  },
  {
    category: 'Downloads',
    question: 'Where can I download Quizora 2.0.0?',
    answer:
      'Visit the Download page to choose the Windows Installer or Portable package and follow the step-by-step installation guide.',
  },
];
