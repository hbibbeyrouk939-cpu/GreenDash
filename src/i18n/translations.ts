import type { DeviceCategory, Locale, RoomId, ThemeMode } from '../types/greendash';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  skipToMain: string;
  navOverview: string;
  navDevices: string;
  navEcoAudit: string;
  navSettings: string;
  themeDark: string;
  themeLight: string;
  themeLowCarbon: string;
  lowCarbonShort: string;
  switchLangLabel: string;
  simulateError: string;
  simulateLoading: string;
  retry: string;
  undo: string;
  close: string;
  cancel: string;
  save: string;
  addDevice: string;
  editDevice: string;
  deleteDevice: string;
  confirmDeleteTitle: string;
  confirmDeleteDesc: string;
  confirmDeleteBtn: string;
  // Overview
  overviewTitle: string;
  overviewSubtitle: string;
  kpiPower: string;
  kpiDailyKwh: string;
  kpiCarbon: string;
  kpiEcoIndex: string;
  deltaUp: string;
  deltaDown: string;
  deltaStable: string;
  chartRoomTitle: string;
  chartRoomSubtitle: string;
  chartTrendTitle: string;
  chartLowCarbonNote: string;
  topConsumersTitle: string;
  topConsumersSubtitle: string;
  quickControlOff: string;
  quickControlOn: string;
  activeDevicesCount: string;
  standbyLabel: string;
  // Devices
  devicesTitle: string;
  devicesSubtitle: string;
  searchPlaceholder: string;
  filterAllRooms: string;
  filterAllStatus: string;
  filterOn: string;
  filterOff: string;
  intensityLabel: string;
  detailsBtn: string;
  deviceDetailTitle: string;
  deviceDailyProjection: string;
  deviceCarbonHour: string;
  emptyDevicesTitle: string;
  emptyDevicesDesc: string;
  emptyFilterTitle: string;
  emptyFilterDesc: string;
  clearFilters: string;
  restoreSeed: string;
  // Device Form
  fieldNameAr: string;
  fieldNameFr: string;
  fieldRoom: string;
  fieldCategory: string;
  fieldMaxWatts: string;
  fieldStandbyWatts: string;
  fieldDailyHours: string;
  fieldSupportsIntensity: string;
  validationRequired: string;
  validationWattsRange: string;
  // Eco Audit
  auditTitle: string;
  auditSubtitle: string;
  auditTransfer: string;
  auditDomNodes: string;
  auditSessionCarbon: string;
  auditEfficiency: string;
  auditPollingStatus: string;
  auditAnimationsStatus: string;
  statusActive: string;
  statusPaused: string;
  statusDisabled: string;
  recsTitle: string;
  recsSubtitle: string;
  recApply: string;
  recApplied: string;
  recLowCarbonTitle: string;
  recLowCarbonDesc: string;
  recDimHighTitle: string;
  recDimHighDesc: string;
  recHvacTitle: string;
  recHvacDesc: string;
  recStandbyTitle: string;
  recStandbyDesc: string;
  historyTitle: string;
  historySubtitle: string;
  colTime: string;
  colRoom: string;
  colPower: string;
  colCarbon: string;
  colGrade: string;
  colMode: string;
  // Settings
  settingsTitle: string;
  settingsSubtitle: string;
  settingsLangSection: string;
  settingsThemeSection: string;
  settingsAlertsSection: string;
  settingsThresholdLabel: string;
  settingsAlertsToggle: string;
  settingsDataSection: string;
  exportJsonBtn: string;
  resetDataBtn: string;
  resetConfirmText: string;
  // Error state
  sensorErrorTitle: string;
  sensorErrorDesc: string;
  // Toasts
  toastAdded: string;
  toastUpdated: string;
  toastDeleted: string;
  toastUndone: string;
  toastThemeChanged: string;
  toastThresholdExceeded: string;
  toastExported: string;
  toastReset: string;
  toastRecApplied: string;
  // Rooms & Categories
  rooms: Record<RoomId, string>;
  categories: Record<DeviceCategory, string>;
  themes: Record<ThemeMode, string>;
  footerNote: string;
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  ar: {
    appName: 'GreenDash',
    tagline: 'منصة الطاقة الذكية والبصمة الرقمية',
    skipToMain: 'تجاوز إلى المحتوى الرئيسي',
    navOverview: 'النظرة العامة',
    navDevices: 'الأجهزة والغرف',
    navEcoAudit: 'مرصد Green IT',
    navSettings: 'الإعدادات',
    themeDark: 'داكن',
    themeLight: 'فاتح',
    themeLowCarbon: 'توفير الطاقة',
    lowCarbonShort: 'وضع الكربون المنخفض',
    switchLangLabel: 'التبديل إلى الفرنسية',
    simulateError: 'محاكاة خطأ مستشعر',
    simulateLoading: 'محاكاة التحميل',
    retry: 'إعادة المحاولة',
    undo: 'تراجع',
    close: 'إغلاق',
    cancel: 'إلغاء',
    save: 'حفظ التغييرات',
    addDevice: 'إضافة جهاز',
    editDevice: 'تعديل الجهاز',
    deleteDevice: 'حذف',
    confirmDeleteTitle: 'تأكيد حذف الجهاز',
    confirmDeleteDesc: 'هل تريد حذف هذا الجهاز من الشبكة المنزلية؟ يمكنك التراجع فورًا من الإشعار.',
    confirmDeleteBtn: 'حذف الجهاز',
    overviewTitle: 'النظرة العامة اللحظية',
    overviewSubtitle: 'مراقبة فورية لاستهلاك الطاقة المنزلية والبصمة الكربونية ومؤشر الكفاءة البيئية.',
    kpiPower: 'الاستهلاك اللحظي',
    kpiDailyKwh: 'التقدير اليومي',
    kpiCarbon: 'البصمة الكربونية',
    kpiEcoIndex: 'مؤشر Eco-Index',
    deltaUp: 'ارتفاع عن المتوسط',
    deltaDown: 'انخفاض عن المتوسط',
    deltaStable: 'مستقر',
    chartRoomTitle: 'توزيع الاستهلاك حسب الغرفة',
    chartRoomSubtitle: 'مقارنة لحظية بالواط ونسبة المساهمة لكل غرفة',
    chartTrendTitle: 'منحنى الاستهلاك لآخر 24 ساعة',
    chartLowCarbonNote: 'تم تبسيط الرسوم البيانية لتقليل استهلاك المعالج والطاقة في وضع الكربون المنخفض.',
    topConsumersTitle: 'أكثر الأجهزة استهلاكًا الآن',
    topConsumersSubtitle: 'تحكم سريع لإيقاف أو خفض شدة الأجهزة الأعلى سحبًا للطاقة',
    quickControlOff: 'إيقاف',
    quickControlOn: 'تشغيل',
    activeDevicesCount: 'جهاز نشط',
    standbyLabel: 'استهلاك وضع الاستعداد',
    devicesTitle: 'إدارة الأجهزة والغرف',
    devicesSubtitle: 'تحكم فوري في الطاقة، ضبط الشدة، وإدارة كاملة للأجهزة المنزلية الذكية.',
    searchPlaceholder: 'ابحث باسم الجهاز أو الفئة...',
    filterAllRooms: 'كل الغرف',
    filterAllStatus: 'كل الحالات',
    filterOn: 'قيد التشغيل',
    filterOff: 'متوقف',
    intensityLabel: 'شدة الاستهلاك',
    detailsBtn: 'التفاصيل',
    deviceDetailTitle: 'بطاقة تفاصيل الجهاز',
    deviceDailyProjection: 'الاستهلاك اليومي المتوقع',
    deviceCarbonHour: 'الانبعاث الساعي',
    emptyDevicesTitle: 'لا توجد أجهزة مضافة حاليًا',
    emptyDevicesDesc: 'أضف جهازًا ذكيًا جديدًا أو أعد تحميل بيانات المحاكاة الافتراضية للبدء.',
    emptyFilterTitle: 'لا توجد نتائج مطابقة',
    emptyFilterDesc: 'جرّب تعديل كلمات البحث أو إزالة فلاتر الغرفة والحالة.',
    clearFilters: 'مسح الفلاتر',
    restoreSeed: 'استعادة الأجهزة الافتراضية',
    fieldNameAr: 'اسم الجهاز (بالعربية)',
    fieldNameFr: 'اسم الجهاز (بالفرنسية)',
    fieldRoom: 'الغرفة',
    fieldCategory: 'الفئة',
    fieldMaxWatts: 'القدرة القصوى (واط)',
    fieldStandbyWatts: 'قدرة الاستعداد (واط)',
    fieldDailyHours: 'متوسط ساعات التشغيل اليومي',
    fieldSupportsIntensity: 'يدعم التحكم التدريجي بالشدة (Slider)',
    validationRequired: 'هذا الحقل مطلوب.',
    validationWattsRange: 'يرجى إدخال قيمة بين 1 و 5000 واط.',
    auditTitle: 'مرصد البصمة الرقمية و Green IT',
    auditSubtitle: 'قياس مباشر لكفاءة الواجهة الحالية وتوصيات فورية لتقليل الأثر الكربوني.',
    auditTransfer: 'وزن الموارد التقديري',
    auditDomNodes: 'عناصر DOM النشطة',
    auditSessionCarbon: 'بصمة الجلسة الحالية',
    auditEfficiency: 'كفاءة الوضع الحالي',
    auditPollingStatus: 'التحديث الدوري للبيانات',
    auditAnimationsStatus: 'الانتقالات والظلال',
    statusActive: 'نشط',
    statusPaused: 'متوقف للتوفير',
    statusDisabled: 'معطّل للتوفير',
    recsTitle: 'توصيات فورية قابلة للتطبيق',
    recsSubtitle: 'طبّق أي توصية بنقرة واحدة وشاهد أثرها المباشر في الاستهلاك ومؤشر Eco-Index.',
    recApply: 'تطبيق الآن',
    recApplied: 'تم التطبيق',
    recLowCarbonTitle: 'تفعيل وضع توفير الطاقة (Low-Carbon Mode)',
    recLowCarbonDesc: 'يعطّل الانتقالات والتدرجات والظلال ويوقف التحديثات الدورية لخفض بصمة الجلسة بنسبة 42%.',
    recDimHighTitle: 'خفض شدة الأجهزة النشطة فوق 65%',
    recDimHighDesc: 'تخفيض الشدة تلقائيًا إلى 60% للأجهزة القابلة للضبط دون التأثير على الراحة اليومية.',
    recHvacTitle: 'تحسين وضع التكييف والتدفئة',
    recHvacDesc: 'ضبط أجهزة المناخ النشطة على مستوى 55% لتقليل ذروة السحب الكهربائي.',
    recStandbyTitle: 'تصفير هدر وضع الاستعداد (Standby)',
    recStandbyDesc: 'فصل الطاقة الخفية عن الأجهزة المتوقفة لتقليل السحب المستمر في الخلفية.',
    historyTitle: 'السجل التاريخي للاستهلاك والبصمة',
    historySubtitle: '120 سجلًا ساعيًا محسّنًا عبر content-visibility لضمان التمرير الفوري.',
    colTime: 'التوقيت',
    colRoom: 'الغرفة',
    colPower: 'القدرة',
    colCarbon: 'البصمة',
    colGrade: 'التصنيف',
    colMode: 'الوضع',
    settingsTitle: 'الإعدادات والتخصيص',
    settingsSubtitle: 'إدارة اللغة، مظهر العرض، عتبة التنبيهات، وتصدير أو إعادة ضبط بيانات المحاكاة.',
    settingsLangSection: 'اللغة واتجاه الواجهة',
    settingsThemeSection: 'وضع العرض والطاقة',
    settingsAlertsSection: 'التنبيهات وحد الاستهلاك',
    settingsThresholdLabel: 'عتبة التنبيه للاستهلاك اللحظي (واط)',
    settingsAlertsToggle: 'تفعيل إشعارات تجاوز الحد والتحديثات',
    settingsDataSection: 'إدارة بيانات المحاكاة (LocalStorage)',
    exportJsonBtn: 'تصدير البيانات كـ JSON',
    resetDataBtn: 'إعادة ضبط البيانات الافتراضية',
    resetConfirmText: 'تأكيد إعادة الضبط',
    sensorErrorTitle: 'تعذّر الاتصال بمستشعر الطاقة المركزي',
    sensorErrorDesc: 'فقد المستشعر المحلي حزمة القياس اللحظية (رمز: TELEMETRY_TIMEOUT). لم يتم فقدان أي إعدادات محفوظة.',
    toastAdded: 'تمت إضافة الجهاز بنجاح.',
    toastUpdated: 'تم تحديث بيانات الجهاز.',
    toastDeleted: 'تم حذف الجهاز.',
    toastUndone: 'تم استرجاع الجهاز المحذوف.',
    toastThemeChanged: 'تم التبديل إلى وضع:',
    toastThresholdExceeded: 'تنبيه: تجاوز الاستهلاك اللحظي العتبة المحددة!',
    toastExported: 'تم تصدير ملف JSON بنجاح.',
    toastReset: 'تمت إعادة ضبط البيانات الافتراضية (12 جهازًا و120 سجلًا).',
    toastRecApplied: 'تم تطبيق التوصية البيئية بنجاح.',
    rooms: {
      living: 'الصالون',
      kitchen: 'المطبخ',
      office: 'المكتب',
      bedroom: 'غرفة النوم',
    },
    categories: {
      climate: 'تكييف ومناخ',
      lighting: 'إضاءة',
      computing: 'حوسبة',
      appliance: 'أجهزة منزلية',
      media: 'وسائط',
      network: 'شبكة',
    },
    themes: {
      dark: 'الوضع الداكن',
      light: 'الوضع الفاتح',
      'low-carbon': 'وضع توفير الطاقة',
    },
    footerNote: 'GreenDash — واجهة خفيفة صديقة للبيئة متوافقة مع WCAG 2.2 AA',
  },
  fr: {
    appName: 'GreenDash',
    tagline: 'Domotique sobre & Observatoire Green IT',
    skipToMain: 'Aller au contenu principal',
    navOverview: 'Vue d’ensemble',
    navDevices: 'Appareils & Pièces',
    navEcoAudit: 'Audit Green IT',
    navSettings: 'Paramètres',
    themeDark: 'Sombre',
    themeLight: 'Clair',
    themeLowCarbon: 'Low-Carbon',
    lowCarbonShort: 'Mode Low-Carbon',
    switchLangLabel: 'Passer en arabe',
    simulateError: 'Simuler erreur capteur',
    simulateLoading: 'Simuler chargement',
    retry: 'Réessayer',
    undo: 'Annuler',
    close: 'Fermer',
    cancel: 'Annuler',
    save: 'Enregistrer',
    addDevice: 'Ajouter un appareil',
    editDevice: 'Modifier l’appareil',
    deleteDevice: 'Supprimer',
    confirmDeleteTitle: 'Confirmer la suppression',
    confirmDeleteDesc: 'Voulez-vous retirer cet appareil du réseau domestique ? Vous pouvez annuler immédiatement via la notification.',
    confirmDeleteBtn: 'Supprimer l’appareil',
    overviewTitle: 'Vue d’ensemble en temps réel',
    overviewSubtitle: 'Suivi instantané de la consommation domestique, de l’empreinte carbone et de l’Eco-Index.',
    kpiPower: 'Puissance instantanée',
    kpiDailyKwh: 'Projection journalière',
    kpiCarbon: 'Empreinte carbone',
    kpiEcoIndex: 'Eco-Index',
    deltaUp: 'En hausse vs moyenne',
    deltaDown: 'En baisse vs moyenne',
    deltaStable: 'Stable',
    chartRoomTitle: 'Répartition par pièce',
    chartRoomSubtitle: 'Consommation instantanée en watts et part relative de chaque pièce',
    chartTrendTitle: 'Courbe de consommation sur 24 h',
    chartLowCarbonNote: 'Graphiques simplifiés pour réduire la charge CPU et l’énergie en mode Low-Carbon.',
    topConsumersTitle: 'Appareils les plus énergivores',
    topConsumersSubtitle: 'Action rapide pour couper ou modérer les postes majeurs',
    quickControlOff: 'Éteindre',
    quickControlOn: 'Allumer',
    activeDevicesCount: 'appareils actifs',
    standbyLabel: 'Veille passive',
    devicesTitle: 'Gestion des appareils et pièces',
    devicesSubtitle: 'Pilotage instantané, variation d’intensité et gestion complète CRUD.',
    searchPlaceholder: 'Rechercher un appareil ou une catégorie...',
    filterAllRooms: 'Toutes les pièces',
    filterAllStatus: 'Tous les statuts',
    filterOn: 'Allumé',
    filterOff: 'Éteint',
    intensityLabel: 'Intensité',
    detailsBtn: 'Détails',
    deviceDetailTitle: 'Fiche détaillée de l’appareil',
    deviceDailyProjection: 'Projection quotidienne',
    deviceCarbonHour: 'Émissions horaires',
    emptyDevicesTitle: 'Aucun appareil enregistré',
    emptyDevicesDesc: 'Ajoutez un appareil connecté ou restaurez les données de démonstration.',
    emptyFilterTitle: 'Aucun résultat correspondant',
    emptyFilterDesc: 'Essayez d’ajuster la recherche ou de réinitialiser les filtres.',
    clearFilters: 'Effacer les filtres',
    restoreSeed: 'Restaurer les appareils par défaut',
    fieldNameAr: 'Nom de l’appareil (Arabe)',
    fieldNameFr: 'Nom de l’appareil (Français)',
    fieldRoom: 'Pièce',
    fieldCategory: 'Catégorie',
    fieldMaxWatts: 'Puissance maximale (W)',
    fieldStandbyWatts: 'Puissance en veille (W)',
    fieldDailyHours: 'Heures d’utilisation / jour',
    fieldSupportsIntensity: 'Prend en charge le variateur (Slider)',
    validationRequired: 'Ce champ est obligatoire.',
    validationWattsRange: 'Veuillez saisir une valeur entre 1 et 5000 W.',
    auditTitle: 'Observatoire Green IT & Empreinte Numérique',
    auditSubtitle: 'Analyse en direct de la sobriété de la session et recommandations actionnables.',
    auditTransfer: 'Poids estimé des ressources',
    auditDomNodes: 'Nœuds DOM actifs',
    auditSessionCarbon: 'Carbone de la session',
    auditEfficiency: 'Efficacité du mode actuel',
    auditPollingStatus: 'Rafraîchissement périodique',
    auditAnimationsStatus: 'Transitions et ombres',
    statusActive: 'Actif',
    statusPaused: 'En pause (éco)',
    statusDisabled: 'Désactivé (éco)',
    recsTitle: 'Recommandations applicables immédiatement',
    recsSubtitle: 'Appliquez une recommandation en un clic et observez l’impact sur l’Eco-Index.',
    recApply: 'Appliquer',
    recApplied: 'Appliqué',
    recLowCarbonTitle: 'Activer le mode Low-Carbon',
    recLowCarbonDesc: 'Coupe transitions, dégradés, ombres et polling périodique pour réduire l’empreinte de session de 42 %.',
    recDimHighTitle: 'Modérer les appareils actifs > 65 %',
    recDimHighDesc: 'Ramène automatiquement l’intensité à 60 % sur les équipements modulables sans perte de confort.',
    recHvacTitle: 'Optimiser le chauffage et la climatisation',
    recHvacDesc: 'Plafonne les équipements climatiques actifs à 55 % pour écrêter les pics de charge.',
    recStandbyTitle: 'Supprimer la consommation fantôme',
    recStandbyDesc: 'Coupe la veille des appareils éteints pour éliminer le talon de consommation.',
    historyTitle: 'Historique de consommation et carbone',
    historySubtitle: '120 relevés horaires optimisés via content-visibility pour un défilement fluide.',
    colTime: 'Horodatage',
    colRoom: 'Pièce',
    colPower: 'Puissance',
    colCarbon: 'Carbone',
    colGrade: 'Score',
    colMode: 'Mode',
    settingsTitle: 'Paramètres et personnalisation',
    settingsSubtitle: 'Langue, mode d’affichage, seuil d’alerte, export JSON et réinitialisation.',
    settingsLangSection: 'Langue et direction',
    settingsThemeSection: 'Mode d’affichage et sobriété',
    settingsAlertsSection: 'Alertes et seuil de puissance',
    settingsThresholdLabel: 'Seuil d’alerte instantanée (W)',
    settingsAlertsToggle: 'Activer les notifications de dépassement et d’actions',
    settingsDataSection: 'Données locales (LocalStorage)',
    exportJsonBtn: 'Exporter les données en JSON',
    resetDataBtn: 'Réinitialiser les données par défaut',
    resetConfirmText: 'Confirmer la réinitialisation',
    sensorErrorTitle: 'Perte de connexion avec le capteur central',
    sensorErrorDesc: 'Le capteur local n’a pas renvoyé la trame temps réel (code : TELEMETRY_TIMEOUT). Vos préférences sont intactes.',
    toastAdded: 'Appareil ajouté avec succès.',
    toastUpdated: 'Appareil mis à jour.',
    toastDeleted: 'Appareil supprimé.',
    toastUndone: 'Appareil restauré.',
    toastThemeChanged: 'Mode activé :',
    toastThresholdExceeded: 'Alerte : la puissance instantanée dépasse le seuil configuré !',
    toastExported: 'Export JSON téléchargé avec succès.',
    toastReset: 'Données par défaut restaurées (12 appareils et 120 relevés).',
    toastRecApplied: 'Recommandation écologique appliquée.',
    rooms: {
      living: 'Salon',
      kitchen: 'Cuisine',
      office: 'Bureau',
      bedroom: 'Chambre',
    },
    categories: {
      climate: 'Climatisation',
      lighting: 'Éclairage',
      computing: 'Informatique',
      appliance: 'Électroménager',
      media: 'Multimédia',
      network: 'Réseau',
    },
    themes: {
      dark: 'Mode Sombre',
      light: 'Mode Clair',
      'low-carbon': 'Mode Low-Carbon',
    },
    footerNote: 'GreenDash — Interface écoconçue conforme WCAG 2.2 AA',
  },
};
