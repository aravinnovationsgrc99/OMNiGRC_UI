import type { CoreDictionary } from "./schema";

export const CORE_AR: CoreDictionary = {
  meta: {
    locale: "ar",
    nativeName: "العربية",
    englishName: "Arabic",
  },
  common: {
    languageLabel: "اللغة",
    selectLanguage: "اختر لغة الواجهة",
    currentLanguageAnnouncement: "تم تبديل لغة الواجهة إلى العربية",
    homeAriaLabel: "الصفحة الرئيسية لـ OMNiGRC",
    themeToggleLabel: "تبديل مظهر الألوان",
    lightMode: "الوضع الفاتح",
    darkMode: "الوضع الداكن",
    bookDemo: "احجز عرضاً توضيحياً",
    requestDemo: "اطلب عرضاً توضيحياً",
    bookWalkthrough: "احجز جولة لمدة 20 دقيقة",
    learnMore: "اعرف المزيد",
    explore: "استكشف",
    guide: "الدليل",
    viewAll: "عرض الكل",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    create: "إنشاء",
    search: "بحث",
    filterAll: "الكل",
    reset: "إعادة تعيين",
    backToHome: "العودة إلى الرئيسية",
    loading: "جارٍ التحميل…",
    submitting: "جارٍ إرسال الطلب…",
    retry: "إعادة المحاولة",
    noResults: "لم يتم العثور على سجلات مطابقة.",
    unexpectedError: "تعذر إتمام طلبك. يرجى المحاولة مرة أخرى بعد قليل.",
    aiAdvisoryNotice: "الذكاء الاصطناعي يقدم المشورة فقط؛ ويحتفظ مسؤولو الامتثال البشريون بسلطة الاعتماد النهائي.",
    regulatoryHumanReviewNotice:
      "تخضع المراجع القانونية والتنظيمية لمراجعة المستشار القانوني المؤهل قبل اعتمادها.",
    illustrativeVisualNotice:
      "مفهوم معماري بصري توضيحي — وليس لقطة شاشة فعلية من النظام الحي.",
  },
  nav: {
    workflows: "سير العمل",
    workflowsHeading: "عشرة مسارات عمل مترابطة للحوكمة والمخاطر والامتثال",
    frameworks: "الأطر التنظيمية",
    frameworksHeading: "معايير الامتثال المدعومة",
    solutions: "الحلول",
    solutionsHeading: "حسب فئة العملاء",
    howItWorks: "كيف يعمل",
    trust: "الثقة والأمان",
    resources: "الموارد",
    pricing: "الأسعار",
    complianceHub: "مركز الامتثال",
    allFrameworks: "جميع الأطر",
    becomePartner: "كن شريكاً",
    contactUs: "اتصل بنا",
    aboutUs: "من نحن",
    blog: "مدونة Ctrl + GRC",
    resourceHub: "مركز الموارد",
    trustVault: "خزينة الثقة",
    openMenu: "تبديل قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    allModulesLink: "جميع وحدات GRC العشر",
  },
  footer: {
    tagline: "إدارة موحدة للمخاطر والأصول والضوابط الأمنية.",
    coreWorkflowsCol: "مسارات العمل الأساسية",
    frameworksCol: "الأطر التنظيمية",
    solutionsCol: "الحلول",
    resourcesCol: "الموارد",
    trustCol: "الثقة والأمان",
    tenantIsolated: "عزل كامل للمستأجرين",
    tenantIsolatedDesc:
      "ذكاء اصطناعي استشاري مع تقليل البيانات. الذكاء الاصطناعي يساعد؛ والإشراف البشري يعتمد.",
    poweredBy: "مدعوم من Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. جميع الحقوق محفوظة.",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    securityOverview: "نظرة عامة على الأمان",
  },
  forms: {
    fullNameLabel: "الاسم الكامل",
    fullNamePlaceholder: "سارة المنصور",
    workEmailLabel: "البريد الإلكتروني للعمل",
    workEmailPlaceholder: "sara@yourcompany.com",
    companyLabel: "الشركة أو المؤسسة",
    companyPlaceholder: "شركة الأفق للتقنية",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "+966 5X XXX XXXX",
    messageLabel: "نطاق الامتثال أو الملاحظات",
    messagePlaceholder: "شارك الأطر المستهدفة أو الجداول الزمنية أو متطلبات الفريق…",
    requiredMark: "*",
    submitDemoCta: "جدولة جولة تعريفية",
    submitContactCta: "إرسال الرسالة",
    submitPartnerCta: "إرسال طلب الشراكة",
    sessionDurationNote: "جلسة مباشرة لمدة 20 دقيقة",
    privacyConsentPrefix:
      "محمي بالتحقق من البريد المؤسسي. بالإرسال فإنك توافق على",
    privacyConsentLink: "سياسة الخصوصية",
    thankYouHeading: "تم استلام الطلب",
    thankYouSubheading: "جارٍ توجيهك إلى صفحة التأكيد…",
    continueButton: "المتابعة إلى التأكيد",
    errors: {
      nameRequired: "يرجى إدخال الاسم الكامل.",
      nameTooShort: "يجب أن يتكون الاسم من حرفين على الأقل.",
      emailRequired: "يرجى إدخال بريد العمل المؤسسي.",
      emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
      emailCorporateOnly:
        "يرجى استخدام بريد عمل مؤسسي (لا تُقبل نطاقات Gmail وYahoo وOutlook).",
      companyRequired: "يرجى إدخال اسم الشركة أو المؤسسة.",
      phoneRequired: "يرجى إدخال رقم هاتف التواصل.",
      phoneInvalid: "يرجى إدخال رقم هاتف صحيح (7–15 رقماً).",
      messageRequired: "يرجى تضمين وصف موجز لاستفسارك.",
      submitFailed:
        "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة على contact@omnigrc.co.",
      rateLimited:
        "تم تسجيل محاولات إرسال كثيرة من هذه الشبكة. يرجى الانتظار قبل المحاولة مجدداً.",
      duplicateSubmission:
        "تم تسجيل طلب حديث باستخدام بريد العمل هذا بالفعل.",
    },
  },
  admin: {
    portalTitle: "لوحة إدارة OMNiGRC",
    loginTitle: "تسجيل دخول المسؤول",
    loginSubtitle:
      "الوصول إلى طلبات العروض التوضيحية ونشر المقالات وإعدادات لغة مساحة العمل.",
    emailLabel: "البريد الإلكتروني للمسؤول",
    passwordLabel: "كلمة المرور",
    signInButton: "تسجيل الدخول",
    signingIn: "جارٍ تسجيل الدخول…",
    signOutButton: "تسجيل الخروج",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من البيانات.",
    dashboardHeading: "لوحة العمليات",
    demoRequestsTab: "طلبات العروض والشراكة",
    blogPostsTab: "مقالات المدونة",
    analyticsHeading: "ملخص الطلبات",
    emptyRequestsTitle: "لا توجد طلبات واردة بعد",
    emptyRequestsDesc: "ستظهر طلبات العروض التوضيحية والشراكات الواردة هنا بوضوح.",
    emptyPostsTitle: "لا توجد مقالات منشورة",
    emptyPostsDesc: "أنشئ أول مقال في الحوكمة والامتثال للنشر في Ctrl + GRC.",
    statusLabel: "الحالة",
    actionsLabel: "الإجراءات",
    confirmDeletePost: "هل تؤكد حذف هذا المقال؟ لا يمكن التراجع عن هذا الإجراء.",
    localePreferenceSaved: "تمت مزامنة تفضيل اللغة عبر حسابك.",
    statusOptions: {
      PENDING: "قيد الانتظار",
      CONTACTED: "تم التواصل",
      SCHEDULED: "مجدول",
      COMPLETED: "مكتمل",
      ARCHIVED: "مؤرشف",
      PUBLISHED: "منشور",
      DRAFT: "مسودة",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC: منصة موحدة لإدارة المخاطر والأصول والضوابط الأمنية",
    defaultDescription:
      "وحّد سجلات المخاطر وجرد الأصول وربط الضوابط واختبارات الامتثال وأدلة التدقيق في طبقة تشغيلية واحدة.",
    routes: {
      home: {
        title: "OMNiGRC: منصة موحدة لإدارة المخاطر والأصول والضوابط الأمنية",
        description:
          "تجاوز جداول البيانات المتفرقة عبر أطر ISO 27001 وISO 42001 وSOC 2 وGDPR وDPDP وHIPAA.",
      },
      compliance: {
        title: "مركز إدارة الامتثال المؤسسي",
        description:
          "استكشف مسارات الامتثال المترابطة في OMNiGRC عبر ISO 27001 وISO 42001 وSOC 2 وGDPR وDPDP Act 2023 وHIPAA.",
      },
      frameworks: {
        title: "دعم أطر الامتثال الموثقة",
        description:
          "اربط الضوابط مرة واحدة وتوافق مع ISO 27001 وISO 42001 وSOC 2 وGDPR وDPDP وHIPAA.",
      },
      demo: {
        title: "جدولة عرض حي لمنصة OMNiGRC",
        description:
          "احجز جولة لمدة 20 دقيقة تغطي تقييم المخاطر وربط الضوابط وأدلة التدقيق المستمرة.",
      },
      pricing: {
        title: "تسعير ونطاق OMNiGRC للمؤسسات",
        description:
          "تحديد واضح لنطاق الأطر المتعددة لفرق الأمان الرشيقة وشركات SaaS وقادة الحوكمة.",
      },
      about: {
        title: "حول OMNiGRC من Arav Innovations",
        description:
          "تعرّف على كيفية ربط OMNiGRC للمخاطر والأصول والضوابط وحوكمة الذكاء الاصطناعي المعتمدة بشرياً.",
      },
      contact: {
        title: "اتصل بفريق OMNiGRC",
        description: "تواصل مع فرق الهندسة والأمان والشراكات في OMNiGRC.",
      },
      howItWorks: {
        title: "كيف تعمل منصة OMNiGRC",
        description:
          "بنية مرحلية تربط نطاق الأصول وتحليل المخاطر 5×5 والربط المشترك للضوابط ودورات الاختبار.",
      },
      trust: {
        title: "بنية الثقة والأمان في OMNiGRC",
        description:
          "اطلع على عزل المستأجرين وحماية الخصوصية وضوابط تقليل البيانات للذكاء الاصطناعي.",
      },
      resources: {
        title: "مركز موارد GRC ومدونة Ctrl + GRC",
        description: "أدلة عملية ورؤى ربط الأطر وموارد هندسة الامتثال.",
      },
      partner: {
        title: "كن شريكاً لـ OMNiGRC",
        description: "تعاون مع OMNiGRC في شراكات MSSP وvCISO واستشارات التدقيق والتقنية.",
      },
      lpIso27001: {
        title: "برنامج امتثال ISO/IEC 27001:2022 ISMS",
        description:
          "تسريع الجاهزية لـ ISO 27001 ومعالجة المخاطر وضوابط الملحق A وبيان قابلية التطبيق.",
      },
      lpIso42001: {
        title: "برنامج حوكمة الذكاء الاصطناعي ISO/IEC 42001:2023 AIMS",
        description:
          "جرد أنظمة الذكاء الاصطناعي وتقييم الأثر الخوارزمي ضمن الملحق A وبوابات الاعتماد البشري.",
      },
      lpSoc2: {
        title: "برنامج الامتثال المستمر لـ SOC 2 Type II",
        description:
          "تنظيم المعايير المشتركة CC1–CC9 ودورات الاختبار 30/60/90 يوماً وأوراق عمل مدقق CPA.",
      },
      lpGdpr: {
        title: "برنامج امتثال GDPR وحوكمة RoPA للاتحاد الأوروبي والمملكة المتحدة",
        description:
          "إدارة سجلات المادة 30 وكيانات المعالجة الفرعية وتقييمات DPIA وسير عمل المادة 33.",
      },
      lpDpdp: {
        title: "برنامج امتثال وحماية البيانات لقانون DPDP الهندي 2023",
        description:
          "تفعيل التزامات أمين البيانات وإشعارات الموافقة وحقوق أصحاب البيانات وضوابط القسم 8.",
      },
      lpHipaa: {
        title: "برنامج جاهزية قاعدة أمان HIPAA وحوكمة BAA",
        description:
          "إدارة الضوابط الإدارية §164.308 والمادية §164.310 والتقنية §164.312 وسجلات BAA.",
      },
    },
  },
};
