import type { CoreDictionary } from "./schema";

export const CORE_PL: CoreDictionary = {
  meta: {
    locale: "pl",
    nativeName: "Polski",
    englishName: "Polish",
  },
  common: {
    languageLabel: "Język",
    selectLanguage: "Wybierz język interfejsu",
    currentLanguageAnnouncement: "Zmieniono język interfejsu na polski",
    homeAriaLabel: "Strona główna OMNiGRC",
    themeToggleLabel: "Przełącz motyw kolorystyczny",
    lightMode: "Tryb jasny",
    darkMode: "Tryb ciemny",
    bookDemo: "Umów demo",
    requestDemo: "Poproś o demo",
    bookWalkthrough: "Umów 20-min prezentację",
    learnMore: "Dowiedz się więcej",
    explore: "Poznaj",
    guide: "Przewodnik",
    viewAll: "Zobacz wszystko",
    save: "Zapisz",
    cancel: "Anuluj",
    delete: "Usuń",
    edit: "Edytuj",
    create: "Utwórz",
    search: "Szukaj",
    filterAll: "Wszystkie",
    reset: "Resetuj",
    backToHome: "Powrót na stronę główną",
    loading: "Ładowanie…",
    submitting: "Wysyłanie zgłoszenia…",
    retry: "Spróbuj ponownie",
    noResults: "Nie znaleziono pasujących rekordów.",
    unexpectedError: "Nie udało się ukończyć żądania. Spróbuj ponownie za chwilę.",
    aiAdvisoryNotice:
      "AI pełni funkcję doradczą; ostateczną decyzję zatwierdzającą zawsze podejmują ludzie odpowiedzialni za zgodność.",
    regulatoryHumanReviewNotice:
      "Odniesienia prawne i regulacyjne wymagają przeglądu przez wykwalifikowanego prawnika.",
    illustrativeVisualNotice:
      "Ilustracyjna koncepcja architektoniczna — nie jest to rzeczywisty zrzut ekranu z działającej aplikacji.",
  },
  nav: {
    workflows: "Procesy",
    workflowsHeading: "Dziesięć połączonych procesów GRC",
    frameworks: "Standardy",
    frameworksHeading: "Obsługiwane normy i regulacje",
    solutions: "Rozwiązania",
    solutionsHeading: "Według segmentu klientów",
    howItWorks: "Jak to działa",
    trust: "Zaufanie i Bezpieczeństwo",
    resources: "Zasoby",
    pricing: "Cennik",
    complianceHub: "Centrum Zgodności",
    allFrameworks: "Wszystkie standardy",
    becomePartner: "Zostań partnerem",
    contactUs: "Kontakt",
    aboutUs: "O nas",
    blog: "Blog Ctrl + GRC",
    resourceHub: "Centrum zasobów",
    trustVault: "Trust Vault",
    openMenu: "Przełącz menu nawigacji",
    closeMenu: "Zamknij menu nawigacji",
    allModulesLink: "Wszystkie 10 modułów GRC",
  },
  footer: {
    tagline: "Zunifikowane zarządzanie ryzykiem, zasobami i kontrolami bezpieczeństwa.",
    coreWorkflowsCol: "Główne procesy",
    frameworksCol: "Standardy",
    solutionsCol: "Rozwiązania",
    resourcesCol: "Zasoby",
    trustCol: "Zaufanie i Bezpieczeństwo",
    tenantIsolated: "Izolacja najemców",
    tenantIsolatedDesc:
      "Doradcza AI z minimalizacją danych. AI wspiera; nadzór ludzki zatwierdza.",
    poweredBy: "Napędzane przez Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. Wszelkie prawa zastrzeżone.",
    privacyPolicy: "Polityka prywatności",
    termsOfService: "Warunki świadczenia usług",
    securityOverview: "Przegląd bezpieczeństwa",
  },
  forms: {
    fullNameLabel: "Imię i nazwisko",
    fullNamePlaceholder: "Anna Kowalska",
    workEmailLabel: "Służbowy e-mail",
    workEmailPlaceholder: "anna@twojafirma.pl",
    companyLabel: "Firma / Organizacja",
    companyPlaceholder: "Acme Sp. z o.o.",
    phoneLabel: "Telefon",
    phonePlaceholder: "+48 XXX XXX XXX",
    messageLabel: "Zakres zgodności lub uwagi",
    messagePlaceholder: "Podaj docelowe standardy, harmonogram lub wymagania zespołu…",
    requiredMark: "*",
    submitDemoCta: "Zaplanuj prezentację",
    submitContactCta: "Wyślij wiadomość",
    submitPartnerCta: "Wyślij zgłoszenie partnerskie",
    sessionDurationNote: "20-min sesja na żywo",
    privacyConsentPrefix:
      "Chronione walidacją służbowego adresu e-mail. Wysyłając, akceptujesz naszą",
    privacyConsentLink: "Politykę prywatności",
    thankYouHeading: "Zgłoszenie odebrane",
    thankYouSubheading: "Przekierowanie na stronę potwierdzenia…",
    continueButton: "Przejdź do potwierdzenia",
    errors: {
      nameRequired: "Proszę podać imię i nazwisko.",
      nameTooShort: "Imię i nazwisko musi mieć co najmniej 2 znaki.",
      emailRequired: "Proszę podać służbowy adres e-mail.",
      emailInvalid: "Proszę podać prawidłowy adres e-mail.",
      emailCorporateOnly:
        "Proszę podać służbowy adres e-mail (Gmail, Yahoo i Outlook nie są akceptowane).",
      companyRequired: "Proszę podać nazwę firmy lub organizacji.",
      phoneRequired: "Proszę podać kontaktowy numer telefonu.",
      phoneInvalid: "Proszę podać prawidłowy numer telefonu (7–15 cyfr).",
      messageRequired: "Proszę krótko opisać swoje zapytanie.",
      submitFailed:
        "Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub napisz na contact@omnigrc.co.",
      rateLimited:
        "Zbyt wiele prób wysyłki z tej sieci. Odczekaj przed kolejną próbą.",
      duplicateSubmission:
        "Niedawne zgłoszenie z tym adresem służbowym zostało już zapisane.",
    },
  },
  admin: {
    portalTitle: "Konsola administratora OMNiGRC",
    loginTitle: "Logowanie administratora",
    loginSubtitle:
      "Zarządzaj zgłoszeniami demo, publikacją wpisów na blogu i preferencją języka.",
    emailLabel: "E-mail administratora",
    passwordLabel: "Hasło",
    signInButton: "Zaloguj się",
    signingIn: "Logowanie…",
    signOutButton: "Wyloguj się",
    invalidCredentials: "Nieprawidłowy e-mail lub hasło. Sprawdź dane logowania.",
    dashboardHeading: "Panel operacyjny",
    demoRequestsTab: "Zgłoszenia demo i partnerzy",
    blogPostsTab: "Artykuły na blogu",
    analyticsHeading: "Podsumowanie zgłoszeń",
    emptyRequestsTitle: "Brak zgłoszeń",
    emptyRequestsDesc: "Nowe prośby o demo oraz zgłoszenia partnerskie pojawią się tutaj.",
    emptyPostsTitle: "Brak opublikowanych artykułów",
    emptyPostsDesc: "Utwórz swój pierwszy artykuł GRC do publikacji na Ctrl + GRC.",
    statusLabel: "Status",
    actionsLabel: "Akcje",
    confirmDeletePost: "Czy na pewno usunąć ten artykuł? Tej operacji nie można cofnąć.",
    localePreferenceSaved: "Preferencja języka została zsynchronizowana z kontem.",
    statusOptions: {
      PENDING: "Oczekujące",
      CONTACTED: "Skontaktowano",
      SCHEDULED: "Zaplanowane",
      COMPLETED: "Zakończone",
      ARCHIVED: "Zarchiwizowane",
      PUBLISHED: "Opublikowane",
      DRAFT: "Szkic",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC: Zunifikowana platforma zarządzania ryzykiem, zasobami i kontrolami",
    defaultDescription:
      "Połącz rejestry ryzyk, ewidencję zasobów, mapowanie kontroli, testy zgodności i dowody audytowe w jednej warstwie operacyjnej.",
    routes: {
      home: {
        title: "OMNiGRC: Zunifikowana platforma zarządzania ryzykiem, zasobami i kontrolami",
        description:
          "Zastąp rozproszone arkusze kalkulacyjne dla ISO 27001, ISO 42001, SOC 2, GDPR, DPDP i HIPAA.",
      },
      compliance: {
        title: "Centrum Zarządzania Zgodnością Przedsiębiorstwa",
        description:
          "Poznaj połączone procesy zgodności OMNiGRC dla ISO 27001, ISO 42001, SOC 2, GDPR, India DPDP Act 2023 i HIPAA.",
      },
      frameworks: {
        title: "Udokumentowane wsparcie standardów zgodności",
        description:
          "Zmapuj kontrole raz i utrzymuj zgodność z ISO 27001, ISO 42001, SOC 2, GDPR, DPDP i HIPAA.",
      },
      demo: {
        title: "Umów prezentację na żywo OMNiGRC",
        description:
          "Zarezerwuj 20-minutową sesję dotyczącą oceny ryzyka, mapowania kontroli i dowodów audytowych.",
      },
      pricing: {
        title: "Cennik i zakres wdrożenia OMNiGRC",
        description:
          "Przejrzysty zakres wielostandardowy dla zespołów bezpieczeństwa, firm SaaS i liderów GRC.",
      },
      about: {
        title: "O OMNiGRC od Arav Innovations",
        description:
          "Dowiedz się, jak OMNiGRC łączy ryzyko, zasoby, kontrole i nadzór nad AI zatwierdzany przez ludzi.",
      },
      contact: {
        title: "Kontakt z OMNiGRC",
        description: "Skontaktuj się z zespołem inżynierii, bezpieczeństwa i partnerstw OMNiGRC.",
      },
      howItWorks: {
        title: "Jak działa OMNiGRC",
        description:
          "Architektura krok po kroku łącząca zakres zasobów, ocenę 5×5, mapowanie krzyżowe i testy.",
      },
      trust: {
        title: "Architektura Zaufania i Bezpieczeństwa OMNiGRC",
        description:
          "Sprawdź izolację najemców, ochronę prywatności oraz zasady minimalizacji danych w AI.",
      },
      resources: {
        title: "Centrum Zasobów GRC i Blog Ctrl + GRC",
        description: "Przewodniki, porównania norm i praktyczne materiały z zakresu zgodności.",
      },
      partner: {
        title: "Zostań partnerem OMNiGRC",
        description: "Współpracuj z OMNiGRC w modelach MSSP, vCISO, doradztwa audytowego i technologii.",
      },
      lpIso27001: {
        title: "Oprogramowanie zgodności ISO/IEC 27001:2022 SZBI",
        description:
          "Przyspiesz gotowość do ISO 27001, postępowanie z ryzykiem, kontrole Załącznika A oraz SoA.",
      },
      lpIso42001: {
        title: "Oprogramowanie nadzoru AI ISO/IEC 42001:2023 AIMS",
        description:
          "Inwentaryzuj systemy AI, oceniaj wpływ według Załącznika A i egzekwuj zatwierdzanie przez ludzi.",
      },
      lpSoc2: {
        title: "Oprogramowanie ciągłej zgodności SOC 2 Type II",
        description:
          "Uporządkuj kryteria CC1–CC9, cykle testów 30/60/90-dniowych oraz dokumentację dla audytorów CPA.",
      },
      lpGdpr: {
        title: "Oprogramowanie zgodności GDPR UE/UK i rejestru RoPA",
        description:
          "Zarządzaj rejestrami Art. 30, podprocesorami Art. 28, ocenami DPIA Art. 35 i procedurami Art. 33.",
      },
      lpDpdp: {
        title: "Oprogramowanie prywatności India DPDP Act 2023",
        description:
          "Realizuj obowiązki Data Fiduciary, klauzule zgody, prawa osób i zabezpieczenia z sekcji 8.",
      },
      lpHipaa: {
        title: "Oprogramowanie gotowości HIPAA Security Rule i BAA",
        description:
          "Utrzymuj zabezpieczenia §164.308, §164.310 i §164.312 oraz rejestr umów BAA.",
      },
    },
  },
};
