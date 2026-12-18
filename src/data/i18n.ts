export type Language = 'en' | 'ar';

export interface Translations {
  appName: string;
  heroTitle: string;
  heroSubtitle: string;
  settings: string;
  teachingOnly: string;
  notForClinical: string;
  alertDetailsBtn: string;
  agentsCount: string;
  rulesCount: string;
  streakLabel: string;
  // Navigation
  navSimulator: string;
  navMatrix: string;
  navCalculator: string;
  navReference: string;
  navQuiz: string;
  // Simulator Card
  solutionALabel: string;
  solutionBLabel: string;
  swapAria: string;
  howCombined: string;
  timeScale: string;
  flowRate: string;
  speedSlow: string;
  speedNormal: string;
  speedFast: string;
  speedRapid: string;
  elapsedTime: string;
  effectiveFlow: string;
  lineStatus: string;
  routeLabel: string;
  patent: string;
  slowing: string;
  occluded: string;
  routeY: string;
  routeBag: string;
  routeSeq: string;
  sound: string;
  muted: string;
  mix: string;
  resume: string;
  pause: string;
  step1s: string;
  flushLine: string;
  revealChem: string;
  hideChem: string;
  reset: string;
  readyCaption: string;
  classicCases: string;
  randomPair: string;
  predictPrompt: string;
  // Potency & Result
  potencyTrend: string;
  potencySubtitle: string;
  bedsideTip: string;
  // Settings Modal
  settingsTitle: string;
  settingsSubtitle: string;
  languageLabel: string;
  darkModeLabel: string;
  darkModeDesc: string;
  predictFirstLabel: string;
  predictFirstDesc: string;
  autoRunLabel: string;
  autoRunDesc: string;
  soundEffectsLabel: string;
  soundEffectsDesc: string;
  visualEffectsLabel: string;
  visualEffectsDesc: string;
  eduAlertsLabel: string;
  eduAlertsDesc: string;
  resetDataTitle: string;
  resetDataDesc: string;
  resetDataBtn: string;
  resetDoneMsg: string;
  closeBtn: string;
  footerNote: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'IV Compatibility Lab',
    heroTitle: 'Intravenous Drug & Fluid Compatibility Sandbox',
    heroSubtitle:
      'Simulate physical precipitation, emulsion cracking, or hidden degradation, and check infusion drip rates.',
    settings: 'Settings',
    teachingOnly: 'Teaching tool only',
    notForClinical: 'not for clinical infusion decisions.',
    alertDetailsBtn: 'Alert and Restrictions Details',
    agentsCount: '20 agents',
    rulesCount: '32 rules',
    streakLabel: 'Streak',
    navSimulator: 'Simulator',
    navMatrix: 'Matrix',
    navCalculator: 'Calculator',
    navReference: 'Reference',
    navQuiz: 'Quiz',
    solutionALabel: 'Solution A (Primary bag)',
    solutionBLabel: 'Solution B (Secondary)',
    swapAria: 'Swap Solution A and Solution B',
    howCombined: 'How are they combined?',
    timeScale: 'Time scale',
    flowRate: 'Flow rate',
    speedSlow: 'Slow',
    speedNormal: 'Normal',
    speedFast: 'Fast',
    speedRapid: 'Rapid',
    elapsedTime: 'Elapsed time',
    effectiveFlow: 'Effective flow',
    lineStatus: 'Line status',
    routeLabel: 'Route',
    patent: 'Patent',
    slowing: 'Slowing',
    occluded: 'Occluded',
    routeY: 'Y-site',
    routeBag: 'Same bag',
    routeSeq: 'Sequential',
    sound: 'Sound',
    muted: 'Muted',
    mix: 'Mix',
    resume: 'Resume',
    pause: 'Pause',
    step1s: 'Step +1s',
    flushLine: 'Flush line',
    revealChem: 'Reveal chemistry',
    hideChem: 'Hide chemistry',
    reset: 'Reset',
    readyCaption: 'Select two solutions and run Mix to observe physical or chemical effects.',
    classicCases: 'Classic teaching cases',
    randomPair: 'Random pair',
    predictPrompt: 'What will happen when these meet? Choose your prediction:',
    potencyTrend: 'Active drug potency trend',
    potencySubtitle: 'Illustrative trend over contact time (not a laboratory assay)',
    bedsideTip: 'Bedside tip',
    settingsTitle: 'Lab Settings',
    settingsSubtitle: 'Customize language, simulation behavior, audio/visuals, and saved progress.',
    languageLabel: 'Language',
    darkModeLabel: 'Dark mode',
    darkModeDesc: 'Switch between light clinical and dark laboratory appearance.',
    predictFirstLabel: 'Predict first (challenge mode)',
    predictFirstDesc: 'Require a compatibility prediction before mixing begins.',
    autoRunLabel: 'Automatic execution upon selection',
    autoRunDesc: 'Start infusion automatically when picking solutions, presets, or matrix pairs.',
    soundEffectsLabel: 'Sound effects',
    soundEffectsDesc: 'Play Web Audio cues for drops, mixing alerts, flushes, and quiz.',
    visualEffectsLabel: 'Enhanced fluid visual effects',
    visualEffectsDesc: 'Enable droplet glow trails, meniscus wave oscillation, and dispersion blur.',
    eduAlertsLabel: 'Display educational alerts',
    eduAlertsDesc: 'Show the clinical teaching disclaimer banner at the top of the workspace.',
    resetDataTitle: 'Reset progress & saved data',
    resetDataDesc: 'Clears your challenge streak, quiz best score, and restores default preferences.',
    resetDataBtn: 'Reset Streak & Data',
    resetDoneMsg: 'Streak, quiz high score, and saved data have been reset.',
    closeBtn: 'Done',
    footerNote:
      'Simplified dataset of 20 items. A pair shown as “not in dataset” is unverified, not safe. Concentration, pH, temperature, brand, and contact time all change real-world results.',
  },
  ar: {
    appName: 'مختبر التوافق الوريدي',
    heroTitle: 'محاكي توافق الأدوية والسوائل الوريدية',
    heroSubtitle:
      'محاكاة الترسيب الفيزيائي، انفصال المستحلب، أو التحلل الكيميائي الخفي، مع حاسبة معدلات التسريب.',
    settings: 'الإعدادات',
    teachingOnly: 'أداة تعليمية فقط',
    notForClinical: 'لا تُستخدم لاتخاذ قرارات التسريب السريري.',
    alertDetailsBtn: 'تفاصيل التنبيه والقيود',
    agentsCount: '20 مادة',
    rulesCount: '32 قاعدة',
    streakLabel: 'التتابع',
    navSimulator: 'المحاكي',
    navMatrix: 'المصفوفة',
    navCalculator: 'الحاسبة',
    navReference: 'المرجع',
    navQuiz: 'الاختبار',
    solutionALabel: 'المحلول A (الكيس الرئيسي)',
    solutionBLabel: 'المحلول B (الثانوي)',
    swapAria: 'تبديل المحلول A والمحلول B',
    howCombined: 'طريقة المزج',
    timeScale: 'سرعة الزمن',
    flowRate: 'معدل التدفق',
    speedSlow: 'بطيء',
    speedNormal: 'طبيعي',
    speedFast: 'سريع',
    speedRapid: 'فائق',
    elapsedTime: 'الزمن المنقضي',
    effectiveFlow: 'التدفق الفعلي',
    lineStatus: 'حالة الخط',
    routeLabel: 'المسار',
    patent: 'سالك',
    slowing: 'يتباطأ',
    occluded: 'مسدود',
    routeY: 'وصلة Y',
    routeBag: 'نفس الكيس',
    routeSeq: 'متتابع',
    sound: 'الصوت',
    muted: 'صامت',
    mix: 'مزج',
    resume: 'استئناف',
    pause: 'إيقاف مؤقت',
    step1s: 'خطوة +1ث',
    flushLine: 'غسل الخط',
    revealChem: 'إظهار الكيمياء',
    hideChem: 'إخفاء الكيمياء',
    reset: 'إعادة ضبط',
    readyCaption: 'اختر محلولين واضغط على مزج لملاحظة التأثيرات الفيزيائية أو الكيميائية.',
    classicCases: 'حالات تعليمية شائعة',
    randomPair: 'زوج عشوائي',
    predictPrompt: 'ماذا سيحدث عند التقائهما؟ اختر توقعك:',
    potencyTrend: 'منحنى فعالية الدواء النشط',
    potencySubtitle: 'اتجاه توضيحي بمرور وقت التلامس (وليس فحصاً مخبرياً)',
    bedsideTip: 'نصيحة سريرية',
    settingsTitle: 'إعدادات المختبر',
    settingsSubtitle: 'تخصيص اللغة، سلوك المحاكاة، المؤثرات السمعية والبصرية، والبيانات المحفوظة.',
    languageLabel: 'اللغة',
    darkModeLabel: 'الوضع الداكن',
    darkModeDesc: 'التبديل بين المظهر النهاري السريري والمظهر المخبري الداكن.',
    predictFirstLabel: 'التوقع أولاً (وضع التحدي)',
    predictFirstDesc: 'طلب توقع التوافق قبل بدء عملية المزج.',
    autoRunLabel: 'التشغيل التلقائي عند الاختيار',
    autoRunDesc: 'بدء التسريب تلقائياً عند اختيار المحاليل أو الحالات الجاهزة أو المصفوفة.',
    soundEffectsLabel: 'المؤثرات الصوتية',
    soundEffectsDesc: 'تشغيل تنبيهات صوتية للقطرات، نتائج المزج، الغسل، والاختبار.',
    visualEffectsLabel: 'المؤثرات البصرية للسوائل',
    visualEffectsDesc: 'تفعيل توهج القطرات، تموج السطح، وتدرج الانتشار.',
    eduAlertsLabel: 'عرض التنبيهات التعليمية',
    eduAlertsDesc: 'إظهار شريط التحذير التعليمي أعلى مساحة العمل.',
    resetDataTitle: 'إعادة ضبط التقدم والبيانات',
    resetDataDesc: 'يمسح سلسلة التحديات وأعلى نتيجة في الاختبار ويعيد الإعدادات الافتراضية.',
    resetDataBtn: 'إعادة ضبط التتابع والبيانات',
    resetDoneMsg: 'تمت إعادة ضبط التتابع وأعلى نتيجة والبيانات المحفوظة.',
    closeBtn: 'تم',
    footerNote:
      'مجموعة بيانات مبسطة من 20 عنصراً. الزوج غير الموجود في القائمة غير موثق وليس آمناً. التركيز ودرجة الحموضة والحرارة ووقت التلامس تغير النتائج الفعلية.',
  },
};
