import { merge, squash } from '@src/content/helpers';
import { formatDateAndTime } from '@src/utils/formatters';
import values from '@src/values';
import { plural } from '@src/content/pl/helpers';
import meta from './meta';
import type { APITypes } from '@api';

const { _ } = squash;

const profile = {
  title: 'Profil',
  about: 'O mnie',
  years: (count: number) => {
    const word = plural(count, { one: 'rok', few: 'lata', many: 'lat' });
    return `${count} ${word}`;
  },
  stats: {
    cases: 'Przypadki',
    discussions: 'Dyskusje',
    likes: 'Polubienia',
    reputation: 'Reputacja',
  },
  sections: {
    account: 'Konto',
    preferences: 'Preferencje',
    support: 'Wsparcie',
  },
  blockedUsersEmpty: {
    title: 'Brak zablokowanych użytkowników',
    message:
      'Osoby, które zablokujesz, pojawią się tutaj. Możesz je odblokować w każdej chwili.',
  },
  menuItems: {
    editProfile: 'Edytuj profil',
    verification: 'Weryfikacja',
    privacyAndSecurity: 'Prywatność i bezpieczeństwo',
    blockedUsers: 'Zablokowani użytkownicy',
    changePassword: 'Zmień hasło',
    deleteAccount: 'Usuń konto',
    dataProtectionInfo: 'Informacje o ochronie danych',
    notifications: 'Powiadomienia',
    darkMode: 'Tryb ciemny',
    language: 'Język',
    helpCenter: 'Centrum pomocy',
    moderationPanel: 'Panel moderacji',
    termsOfService: 'Regulamin usługi',
    privacyPolicy: 'Polityka prywatności',
    aboutRecoMed: `O ${values.appName}`,
    signOut: 'Wyloguj',
  },
  verified: 'Zweryfikowany ✓',
  version: `v${values.version}`,
  footer: `${values.appName} © ${values.copyrightYear} • Platforma współpracy klinicznej`,
  modals: {
    notificationsEnabled: 'Powiadomienia włączone',
    notificationsEnabledMessage:
      'Będziesz otrzymywać powiadomienia push o aktualizacjach.',
    notificationsDisabled: 'Powiadomienia wyłączone',
    notificationsDisabledMessage:
      'Nie będziesz już otrzymywać powiadomień push.',
    themeUpdated: 'Motyw zaktualizowany',
    themeUpdatedMessage: (isDarkMode: boolean) =>
      `Tryb ${!isDarkMode ? 'ciemny' : 'jasny'} został włączony. Motyw aplikacji został zaktualizowany.`,
    languageUpdated: 'Język zaktualizowany',
    languageUpdatedMessage: (lang: string) =>
      `Język został ustawiony na ${lang}.`,
    signedOut: 'Wylogowano',
    signedOutMessage: 'Zostałeś pomyślnie wylogowany.',
    documentsSubmitted: 'Dokumenty przesłane',
    documentsSubmittedMessage: merge(
      'Twoje dokumenty zostały przesłane do weryfikacji. Zostaniesz powiadomiony po zakończeniu procesu weryfikacji.',
    ),
    photoUpdated: 'Zdjęcie zaktualizowane',
    photoUpdatedMessage:
      'Twoje zdjęcie profilowe zostało pomyślnie zaktualizowane.',
    updateVerification: 'Aktualizuj weryfikację',
    updateVerificationMessage:
      'Prześlij nowe dokumenty weryfikacyjne, aby zaktualizować swoje dane.',
    uploadDocuments: 'Prześlij dokumenty',
    changeProfilePhoto: 'Zmień zdjęcie profilowe',
    changeProfilePhotoMessage:
      'Wybierz, jak chcesz zaktualizować swoje zdjęcie',
    takePhoto: 'Zrób zdjęcie',
    chooseFromLibrary: 'Wybierz z biblioteki',
    removePhoto: 'Usuń zdjęcie',
    verificationStatus: 'Status weryfikacji',
    verificationStatusMessage: ({
      date,
      credentials,
      institution,
    }: APITypes.User.VerificationStatus) =>
      squash(
        'Twoje dane lekarza zostały zweryfikowane.',
        _,
        `Zweryfikowano: ${formatDateAndTime(date, 'date', meta.locale)}`,
        `Kwalifikacje: ${credentials}`,
        `Instytucja: ${institution}`,
      ),
    updateDocuments: 'Aktualizuj dokumenty',
    signOut: 'Wyloguj się',
    signOutMessage: 'Czy na pewno chcesz się wylogować?',
  },
  languageSelection: {
    selectLanguage: 'Wybierz język',
  },
  completionGate: {
    title: 'Uzupełnij profil, aby kontynuować',
    description:
      'Musisz uzupełnić wymagane dane profilu, zanim skorzystasz z głównych funkcji aplikacji.',
    signOut: 'Wyloguj',
  },
  edit: {
    title: 'Edytuj profil',
    changeProfilePhoto: 'Zmień zdjęcie profilowe',
    basicInformation: 'Podstawowe informacje',
    unnamedUser: 'Nienazwany użytkownik',
    fullName: 'Imię i nazwisko',
    enterFullName: 'Wprowadź swoje imię i nazwisko',
    email: 'E-mail',
    noEmail: 'Brak e-maila',
    enterEmail: 'Wprowadź swój e-mail',
    professionalInformation: 'Informacje zawodowe',
    hospitalInstitution: 'Szpital/Instytucja',
    noHospital: 'Brak szpitala',
    enterHospital: 'Wprowadź swój szpital lub instytucję',
    specialization: 'Specjalizacja',
    specializationRequired: 'Specjalizacja *',
    selectSpecialization: 'Wybierz specjalizację',
    yearsOfExperience: 'Lata doświadczenia',
    years: 'Lata',
    credentials: 'Kwalifikacje',
    noCredentials: 'Brak kwalifikacji',
    enterCredentials: 'Wprowadź swoje kwalifikacje',
    credentialsHint: 'Oddziel przecinkami (np. MD, FACC, PhD)',
    bio: 'Biografia',
    noBio: 'Brak biografii',
    writeBio: 'Napisz krótką biografię...',
    bioHint: 'Opowiedz innym lekarzom o sobie',
    verifiedPhysician: 'Zweryfikowany lekarz',
    credentialsVerified: 'Twoje kwalifikacje zostały zweryfikowane',
    update: 'Aktualizuj',
    saving: 'Zapisywanie...',
    saveChanges: 'Zapisz zmiany',
    modals: {
      enterName: 'Wprowadź swoje imię.',
      enterEmail: 'Wprowadź swój e-mail.',
      enterHospital: 'Wprowadź swój szpital/instytucję.',
      profileUpdateFailed: 'Aktualizacja nieudana',
      profileUpdateFailedMessage:
        'Nie udało się zaktualizować profilu. Spróbuj ponownie.',
      profileUpdated: 'Profil zaktualizowany',
      profileUpdatedMessage: 'Twój profil został pomyślnie zaktualizowany.',
      changePhoto: 'Zmień zdjęcie',
      changePhotoMessage: 'Wybierz, jak chcesz zaktualizować swoje zdjęcie',
      photoUpdated: 'Zdjęcie zaktualizowane',
      photoUpdatedMessage:
        'Twoje zdjęcie profilowe zostało pomyślnie zaktualizowane.',
      updateVerification: 'Aktualizuj weryfikację',
      updateVerificationMessage:
        'Prześlij nowe dokumenty weryfikacyjne, aby zaktualizować swoje kwalifikacje.',
      uploadMedicalLicense: 'Prześlij licencję medyczną',
      uploadBoardCertification: 'Prześlij certyfikat zarządu',
      uploadOtherDocument: 'Prześlij inny dokument',
      documentSubmitted: 'Dokument przesłany',
      medicalLicenseSubmitted:
        'Twoja licencja medyczna została przesłana do weryfikacji.',
      boardCertificationSubmitted:
        'Twój certyfikat zarządu został przesłany do weryfikacji.',
      documentSubmittedMessage:
        'Twój dokument został przesłany do weryfikacji.',
    },
    specializations: {
      cardiology: 'Kardiologia',
      neurology: 'Neurologia',
      oncology: 'Onkologia',
      pediatrics: 'Pediatria',
      radiology: 'Radiologia',
      surgery: 'Chirurgia',
      emergency: 'Medycyna ratunkowa',
      internal: 'Medycyna wewnętrzna',
      dermatology: 'Dermatologia',
      psychiatry: 'Psychiatria',
      orthopedics: 'Ortopedia',
      gastroenterology: 'Gastroenterologia',
      none: 'Brak',
    },
  },
} as const;

export default profile;
