// The server writes these in English; anything else is user content and stays as it is.
const POLISH: Record<string, string> = {
  'New case comment': 'Nowy komentarz do przypadku',
  'New comment on your case': 'Nowy komentarz do Twojego przypadku',
  'New reply to a case comment': 'Nowa odpowiedź na komentarz',
  'New discussion reply': 'Nowa odpowiedź w dyskusji',
  'New reply to your discussion': 'Nowa odpowiedź w Twojej dyskusji',
  'You were mentioned': 'Wspomniano o Tobie',
  'New message': 'Nowa wiadomość',
  'Recommendation approved': 'Rekomendacja zatwierdzona',
  'Final recommendation approved': 'Zatwierdzono rekomendację końcową',
  'Recommendation overridden': 'Rekomendacja zmieniona',
  'New report': 'Nowe zgłoszenie',
  'New moderation report': 'Nowe zgłoszenie do moderacji',
  'AI export ready': 'Eksport AI jest gotowy',
  'Sent an attachment': 'Wysłano załącznik',
  'case report awaiting review': 'Zgłoszenie przypadku czeka na sprawdzenie',
  'discussion report awaiting review':
    'Zgłoszenie dyskusji czeka na sprawdzenie',
  'comment report awaiting review':
    'Zgłoszenie komentarza czeka na sprawdzenie',
  'reply report awaiting review': 'Zgłoszenie odpowiedzi czeka na sprawdzenie',
  'Dr. Michael Roberts commented on "Complex heart failure with multiple comorbidities"':
    'Dr Michael Roberts komentuje „Complex heart failure with multiple comorbidities”',
  'Dr. Michael Roberts replied in the heart failure discussion thread':
    'Dr Michael Roberts odpowiada w wątku o niewydolności serca',
  'Dr. Emily Watson approved the final treatment recommendation on your heart failure case':
    'Dr Emily Watson zatwierdza końcową rekomendację leczenia w Twoim przypadku niewydolności serca',
  'Dr. James Park replied to "SGLT2 inhibitors in non-diabetic heart failure"':
    'Dr James Park odpowiada na „SGLT2 inhibitors in non-diabetic heart failure”',
  'Dr. Emily Watson mentioned you in a discussion about anticoagulation':
    'Dr Emily Watson wspomina o Tobie w dyskusji o antykoagulacji',
  'Dr. David Kim sent you a message': 'Dr David Kim wysyła Ci wiadomość',
  'Dr. Sarah Chen commented on "Atypical presentation of stroke in young adult"':
    'Dr Sarah Chen komentuje „Atypical presentation of stroke in young adult”',
  'A user report was filed for review in the AI disclosure discussion':
    'Zgłoszono do sprawdzenia dyskusję o ujawnianiu użycia AI',
};

const FOLLOWED_TITLES: [pattern: RegExp, prefix: string][] = [
  [/^New case from (.+)$/, 'Nowy przypadek od: '],
  [/^New discussion from (.+)$/, 'Nowa dyskusja od: '],
];

function localizeServerText(text: string, locale: string) {
  if (!locale.startsWith('pl')) return text;
  if (POLISH[text]) return POLISH[text];
  for (const [pattern, prefix] of FOLLOWED_TITLES) {
    const match = pattern.exec(text);
    if (match) return prefix + match[1];
  }
  return text;
}

export default localizeServerText;
