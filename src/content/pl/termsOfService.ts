import { merge, squash } from '@src/content/helpers';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';

const { _, guard } = squash;

const lastUpdated = '1 stycznia 2026' as const;

const termsOfService = {
  title: 'Regulamin usługi',
  lastUpdated: `Obowiązuje od: ${lastUpdated}`,
  sections: {
    eligibility: {
      title: 'Kwalifikowalność',
      body: squash(
        `Aby korzystać z ${values.appName}, musisz:`,
        _,
        '• Być licencjonowanym pracownikiem ochrony zdrowia.',
        '• Podawać prawdziwe i dokładne informacje o swoich kwalifikacjach.',
        '• Ukończyć proces weryfikacji konta.',
        '• Mieć co najmniej 18 lat.',
        '• Posiadać uprawnienia do wykonywania zawodu lekarza w swojej jurysdykcji.',
        _,
        'Zastrzegamy sobie prawo do weryfikacji poświadczeń i do zawieszania kont, które podają fałszywe informacje.',
      ),
    },
    accountResponsibilities: {
      title: 'Odpowiedzialność konta',
      body: squash(
        'Jesteś odpowiedzialny za:',
        _,
        '• Zachowanie poufności danych logowania do konta.',
        '• Wszystkie działania wykonywane przy użyciu Twojego konta.',
        '• Niezwłoczne zgłoszenie nieautoryzowanego dostępu.',
        '• Utrzymywanie aktualnych informacji o swoich kwalifikacjach.',
        '• Korzystanie z silnego, unikalnego hasła.',
      ),
    },
    professionalConduct: {
      title: 'Zachowanie profesjonalne',
      body: squash(
        `Korzystając z ${values.appName}, zobowiązujesz się:`,
        _,
        '• Utrzymywać profesjonalny i kulturalny ton komunikacji.',
        '• Udostępniać informacje rzetelne i oparte na dowodach.',
        '• Chronić poufność danych pacjenta w każdym czasie.',
        '• Nie udostępniać identyfikowalnych informacji pacjenta.',
        '• Zgłaszać treści nieprawidłowe lub szkodliwe.',
        '• Przestrzegać obowiązujących przepisów medycznych.',
        '• Uznawać ograniczenia konsultacji zdalnych.',
      ),
    },
    patientPrivacyAndHIPAA: {
      title: merge(
        'Prywatność pacjenta',
        guard('& HIPAA', shouldShowBoldStatements('hipaa')),
      ),
      body: squash(
        'Prywatność pacjenta i zgodność:',
        _,
        '• Przestrzegaj obowiązujących przepisów o ochronie prywatności pacjenta (np. HIPAA tam, gdzie mają zastosowanie).',
        '• Nie udostępniaj danych pacjenta bez odpowiednich uprawnień.',
        '• Anonimizuj wszystkie dane pacjenta zawarte w przypadkach.',
        '• Wykorzystuj przypadki wyłącznie do celów edukacyjnych, jeżeli to ma zastosowanie.',
        '• Uzyskaj odpowiednią zgodę, gdy jest wymagana.',
        '• Zgłaszaj wszelkie podejrzenia naruszenia prywatności.',
      ),
    },
    contentGuidelines: {
      title: 'Wytyczne dotyczące treści',
      body: squash(
        'Treści, które udostępniasz, muszą:',
        _,
        '• Być rzetelne i oparte na dowodach.',
        '• Nie naruszać praw własności intelektualnej.',
        '• Nie zawierać spamu ani materiałów promocyjnych.',
        '• Nie zawierać złośliwych lub szkodliwych treści.',
        '• Spełniać zawodowe standardy medyczne.',
      ),
    },
    intellectualProperty: {
      title: 'Własność intelektualna',
      body: squash(
        `${values.appName} jest właścicielem zawartości i technologii platformy.`,
        _,
        '• Zachowujesz prawa autorskie do treści, które tworzysz.',
        '• Udzielasz nam licencji na wyświetlanie Twoich treści na platformie.',
        '• Nie możesz kopiować ani powielać funkcji platformy.',
        '• Znaki towarowe i logotypy są zastrzeżone.',
      ),
    },
    limitationOfLiability: {
      title: 'Ograniczenie odpowiedzialności',
      body: squash(
        `${values.appName} jest dostarczany "tak jak jest" i nie udzielamy gwarancji:`,
        _,
        '• Nie gwarantujemy dokładności treści publikowanych przez użytkowników.',
        '• Nie ponosimy odpowiedzialności za decyzje kliniczne podjęte na podstawie treści z platformy.',
        '• Nie odpowiadamy za treści publikowane przez osoby trzecie.',
        '• Nasza odpowiedzialność jest ograniczona do zakresu dozwolonego przez prawo.',
        '• Nie udzielamy porad medycznych ani diagnoz.',
      ),
    },
    termination: {
      title: 'Zawieszenie i zakończenie konta',
      body: squash(
        'Możemy zawiesić lub zakończyć Twoje konto z następujących powodów:',
        _,
        '• Naruszenie Regulaminu.',
        '• Naruszenie zasad profesjonalnego zachowania.',
        '• Podawanie fałszywych informacji o kwalifikacjach.',
        '• Naruszenia prywatności lub bezpieczeństwa.',
        '• Długotrwała nieaktywność konta.',
      ),
    },
    changesToTerms: {
      title: 'Zmiany w regulaminie',
      body: squash(
        'Zmiany w Regulaminie:',
        _,
        '• Możemy aktualizować Regulamin w dowolnym momencie.',
        '• O poważnych zmianach powiadomimy użytkowników.',
        '• Kontynuowanie korzystania z usługi po zmianach oznacza akceptację zaktualizowanego Regulaminu.',
        '• Jeśli nie zgadzasz się ze zmianami, możesz zaprzestać korzystania z usługi.',
        '• Poprzednie wersje Regulaminu są dostępne na żądanie.',
      ),
    },
  },
  welcome: `Witaj w ${values.appName}`,
  introduction: merge(
    `Korzystając z ${values.appName}, wyrażasz zgodę na niniejszy Regulamin usługi.`,
    'Przeczytaj go uważnie przed rozpoczęciem korzystania z naszej platformy.',
  ),
  warningTitle: 'Ważne informacje',
  warningText: merge(
    `${values.appName} jest narzędziem do współpracy dla pracowników ochrony zdrowia.`,
    'Nie zastępuje profesjonalnej oceny medycznej.',
    'Wszystkie decyzje kliniczne pozostają w gestii lekarza prowadzącego pacjenta.',
  ),
  agreement: merge(
    `Korzystając z ${values.appName}, potwierdzasz, że przeczytałeś, zrozumiałeś i akceptujesz Regulamin usługi.`,
  ),
  questions: 'Masz pytania dotyczące Regulaminu?',
} as const;

export default termsOfService;
