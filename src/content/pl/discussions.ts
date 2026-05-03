import { merge } from '@src/content/helpers';

const discussions = {
  categories: {
    all: 'Wszystkie',
    drugInteraction: 'Interakcje lekowe',
    diagnosis: 'Diagnozy',
    treatment: 'Leczenie',
    sideEffects: 'Zwroty',
    general: 'Generalne',
  },
  title: 'Dyskusje',
  notFound: {
    title: 'Dyskusja nie znaleziona',
    message: 'Dyskusja nie znaleziona',
  },
  pinned: 'Przypięte',
  started: 'Rozpoczęte',
  participating: (count: number) =>
    `${count} uczestniczy${count > 1 ? 'ą' : ''}`,
  replies: (count: number) => `${count} odpowiedzi${count > 1 ? 'i' : ''}`,
  addReply: 'Dodaj odpowiedź...',
  replyingTo: ({ name }: { name: string }) => `Odpowiadanie do ${name}`,
  replyTo: ({ name }: { name: string }) => `Odpowiedz do ${name}...`,
  reply: 'Odpowiedź',
  report: 'Zgłoś',
  edited: 'edytowane',
  edit: 'Edytuj',
  delete: 'Usuń',
  history: 'Historia',
  viewHistory: 'Pokaż historię',
  confirmDelete:
    'Czy na pewno chcesz usunąć tę odpowiedź? Tej czynności nie można cofnąć.',
  errorDeleting: 'Nie można usunąć odpowiedzi. Spróbuj ponownie.',
  allDiscussions: 'Wszystkie dyskusje',
  sortBy: {
    latest: 'Najnowsze',
    popular: 'Popularne',
    mostReplies: 'Najwięcej odpowiedzi',
  },
  noDiscussionsFound: 'Nie znaleziono dyskusji',
  noDiscussionsDescription:
    'Bądź pierwszym, który rozpocznie dyskusję w tej kategorii',
  startDiscussion: 'Rozpocznij dyskusję',
  new: {
    title: 'Nowa dyskusja',
    selectCategory: 'Wybierz kategorię',
    addTag: 'Dodaj tag',
    maxTags: 'Maksymalnie 5 tagów',
    enterTitle: 'Proszę wprowadzić tytuł dyskusji.',
    enterContent: 'Proszę wprowadzić treść dyskusji.',
    selectCategoryRequired: 'Proszę wybrać kategorię.',
    discussionStarted: 'Dyskusja rozpoczęta',
    discussionPosted: 'Twoja dyskusja została pomyślnie opublikowana.',
    discussionFailedTitle: 'Nieudane opublikowanie dyskusji',
    discussionFailedMessage:
      'Nie można opublikować dyskusji. Sprawdź połączenie i spróbuj ponownie.',
    titleLabel: 'Tytuł',
    titleHint: 'Napisz jasne, konkretne pytanie lub temat',
    titlePlaceholder:
      'np. Najlepsze praktyki w zarządzaniu interakcjami leków u pacjentów w podeszłym wieku',
    discussionContent: 'Treść dyskusji',
    contentHint:
      'Podaj kontekst, podziel się doświadczeniem lub zadaj konkretne pytania',
    contentPlaceholder: merge(
      'Podziel się swoimi przemyśleniami, doświadczeniami lub pytaniami.',
      'Bądź konkretny, aby zachęcić do znaczących odpowiedzi ze strony społeczności...',
    ),
    tipsTitle: 'Wskazówki dotyczące świetnych dyskusji',
    tips: {
      beSpecific: 'Bądź konkretny i podaj kontekst',
      referenceStudies: 'Odniesienie do odpowiednich badań lub wytycznych',
      askQuestions: 'Zadawaj otwarte pytania, aby zachęcić do dyskusji',
      shareExperience: 'Uwzględnij własne doświadczenie lub perspektywę',
    },
    selectedTags: 'Wybrane:',
    communityGuidelines: 'Wytyczne społeczności',
    guidelinesText: merge(
      'Publikując, zgadzasz się na utrzymanie profesjonalnego dyskursu,',
      'poszanowanie prywatności pacjentów i dostarczanie informacji opartych na dowodach, gdy jest to możliwe.',
    ),
    tagSuggestions: {
      clinicalPractice: 'praktyka-kliniczna',
      evidenceBased: 'oparte-na-dowodach',
      caseStudy: 'studium-przypadku',
      guidelines: 'wytyczne',
      pharmacology: 'farmakologia',
      patientCare: 'opieka-nad-pacjentem',
      bestPractices: 'najlepsze-praktyki',
      research: 'badania',
      education: 'edukacja',
      collaboration: 'współpraca',
      aiMedicine: 'sztuczna-inteligencja-medycyna',
      telemedicine: 'telemedycyna',
    },
  },
} as const;

export default discussions;
