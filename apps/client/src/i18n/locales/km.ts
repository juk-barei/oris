import type { TranslationSchema } from './en';

export const km: TranslationSchema = {
  simulationComparison: {
    title: 'ការប្រៀបធៀបយុទ្ធសាស្ត្រ',
    strategy: 'យុទ្ធសាស្ត្រ',
    runs: 'ចំនួនសាកល្បងសរុប',
    bankrupt: 'ទុនមិនគ្រប់',
    capped: 'លើសកំណត់តុ',
    completed: 'បានបញ្ចប់',
    ruinRate: 'អត្រាទុនមិនគ្រប់',
    seed: 'គ្រាប់ពូជចៃដន្យ',
    explanation:
      'យុទ្ធសាស្ត្រនីមួយៗប្រើការកំណត់ និងគ្រាប់ពូជចៃដន្យដូចគ្នា។ ចំនួនតំណាងឱ្យការសាកល្បងរបស់អ្នកលេងម្នាក់ៗ ហើយក្រាហ្វបង្ហាញយុទ្ធសាស្ត្រដែលបានជ្រើសរើស។',
    ruinDefinition:
      'អត្រាទុនមិនគ្រប់ = ចំនួនសាកល្បងដែលទុនមិនគ្រប់ / ចំនួនសាកល្បងសរុប។ ទុនមិនគ្រប់មានន័យថាមិនអាចទូទាត់ប្រាក់ភ្នាល់បន្ទាប់តាមកាលកំណត់។ លើសកំណត់តុមានន័យថាប្រាក់ភ្នាល់លើសអតិបរមារបស់តុ ហើយត្រូវរាប់ដោយឡែក។ បើលើសកំណត់ទាំងពីរ ត្រូវពិនិត្យទុនជាមុន។',
  },
  simulation: {
    invalidStrategy: 'សូមជ្រើសរើសយុទ្ធសាស្ត្រភ្នាល់ដែលគាំទ្រ។',
    invalidTableMaxBet:
      'សូមបញ្ចូលប្រាក់ភ្នាល់អតិបរមានៃតុដែលយ៉ាងហោចណាស់ស្មើប្រាក់ភ្នាល់គោល។',
    flatBetting: 'ការភ្នាល់ថេរ',
    martingale: 'Martingale',
    reverseMartingale: 'Martingale បញ្ច្រាស / Paroli',
    tableMaxBet: 'ប្រាក់ភ្នាល់អតិបរមារបស់តុ (ស្រេចចិត្ត)',
    tableMaxBetHint:
      'ទុកទទេសម្រាប់គ្មានដែនកំណត់តុ។ ត្រូវតែស្មើ ឬធំជាងប្រាក់ភ្នាល់គោល។',
    flatNote:
      'ការភ្នាល់ថេររក្សាប្រាក់ភ្នាល់គោលដដែល។ លំនាំនៃការភ្នាល់មិនផ្លាស់ប្តូរផលត្រឡប់រំពឹងទុកតាមទ្រឹស្តីក្នុងមួយឯកតាភ្នាល់ទេ។',
    martingaleNote:
      'Martingale បង្កើនប្រាក់ភ្នាល់ទ្វេដងបន្ទាប់ពីចាញ់ ហើយកំណត់ទៅប្រាក់ភ្នាល់គោលវិញពេលឈ្នះ។ ការចាញ់ជាប់គ្នាអាចទាមទារប្រាក់ភ្នាល់លើសទុន ឬដែនកំណត់តុ។ ពេលស្មើ ប្រាក់ភ្នាល់នៅដដែល។',
    reverseMartingaleNote:
      'Martingale បញ្ច្រាស / Paroli បង្កើនប្រាក់ភ្នាល់ទ្វេដងបន្ទាប់ពីឈ្នះ ហើយកំណត់ទៅប្រាក់ភ្នាល់គោលវិញពេលចាញ់។ ពេលស្មើ ប្រាក់ភ្នាល់នៅដដែល។ ការបង្កើនប្រាក់ភ្នាល់មិនផ្លាស់ប្តូរផលត្រឡប់រំពឹងទុកតាមទ្រឹស្តីក្នុងមួយឯកតាភ្នាល់ទេ។',
  },
  landingNav: {
    brand: 'Oris',
    devBadge: 'Dev',
    overview: 'ទិដ្ឋភាពទូទៅ',
    sampleGames: 'ហ្គេមគំរូ',
    methodology: 'វិធីសាស្ត្រ',
    exploreGames: 'ស្វែងយល់ពីហ្គេម',
  },
  common: {
    save: 'រក្សាទុក',
    cancel: 'បោះបង់',
    delete: 'លុប',
    search: 'ស្វែងរក...',
    active: 'សកម្ម',
    restricted: 'កម្រិត',
    restrictedAccess: 'គ្មានសិទ្ធិចូលដំណើរការ',
    accessDenied: 'គ្មានសិទ្ធិចូលដំណើរការ',
    close: 'បិទ',
    closeModal: 'បិទផ្ទាំង',
    copy: 'ចម្លង',
    copied: 'បានចម្លង!',
    notProvided: 'មិនមានទិន្នន័យ',
    all: 'ទាំងអស់',
    of: 'នៃ',
  },
  list: {
    countLabel: 'លទ្ធផល',
    showing: 'បង្ហាញ',
    clearAllFilters: 'សម្អាតការត្រងទាំងអស់',
    clearSearch: 'សម្អាតការស្វែងរក',
    searchPlaceholder: 'ស្វែងរក...',
    route: 'ក្រុម',
    filters: 'ការត្រង',
    readOnlyLocked: 'ជាប់សោ (អានតែប៉ុណ្ណោះ)',
  },
  status: {
    active: 'សកម្ម',
    suspended: 'ផ្អាក',
    pending: 'រង់ចាំ',
    inactive: 'អសកម្ម',
  },
  photoUpload: {
    label: 'រូបភាព',
    optional: '(ស្រេចចិត្ត)',
    uploadButton: 'ផ្ទុករូបភាព',
    changeButton: 'ប្តូររូបភាព',
    removeButton: 'លុបរូបភាព',
    dragDropText: 'អូស និងទម្លាក់រូបភាពទីនេះ ឬចុចដើម្បីជ្រើសរើស',
    supportedFormats: 'JPG, PNG, WebP រហូតដល់ 5MB',
    fileSizeError: 'ទំហំឯកសារលើសពី 5MB',
    fileTypeError: 'សូមជ្រើសរើសឯកសាររូបភាពត្រឹមត្រូវ (JPG, PNG, WebP)',
    enterUrl: 'ឬបិទភ្ជាប់ URL រូបភាព',
    urlPlaceholder: 'https://example.com/photo.jpg',
    imageSelected: 'បានជ្រើសរើសរូបភាព',
    uploadedFromDevice: 'ផ្ទុកពីឧបករណ៍',
    apply: 'អនុវត្ត',
    readError: 'មិនអាចអានឯកសាររូបភាពបានទេ',
  },
  unsavedChanges: {
    title: 'បោះបង់ការផ្លាស់ប្តូរដែលមិនបានរក្សាទុក?',
    description:
      'អ្នកមានការផ្លាស់ប្តូរដែលមិនបានរក្សាទុកក្នុងទម្រង់នេះ។ ប្រសិនបើអ្នកចាកចេញឥឡូវនេះ ការផ្លាស់ប្តូរទាំងអស់នឹងបាត់បង់ជារៀងរហូត។',
    keepEditing: 'បន្តកែសម្រួល',
    discard: 'បោះបង់ការផ្លាស់ប្តូរ',
  },
};
