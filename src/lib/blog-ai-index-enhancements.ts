export type BlogAiIndexEnhancement = {
  answerLabel: string
  answerHeading: string
  directAnswer: string
  quickFacts: { label: string; value: string }[]
  table: {
    title: string
    headers: string[]
    rows: string[][]
    note: string
  }
  faqTitle: string
  faq: { question: string; answer: string }[]
  cta: { heading: string; description: string; label: string; href: string }
  links: { label: string; href: string }[]
}

const englishEnhancements: Record<string, BlogAiIndexEnhancement> = {
  resume: {
    answerLabel: 'Direct answer',
    answerHeading: 'What makes a resume photo work?',
    directAnswer: 'A good resume photo is current, recognizable, and calm enough to sit beside your name without distracting from your experience. If a photo is requested and no size is given, start with a clean square crop around 600 x 600 pixels or a 5 x 5 cm print version.',
    quickFacts: [
      { label: 'Best default crop', value: '1:1 square portrait' },
      { label: 'Digital starting point', value: '600 x 600 px or larger' },
      { label: 'Print starting point', value: '5 x 5 cm' },
      { label: 'Tone', value: 'Clean, current, restrained' },
    ],
    table: {
      title: 'Resume photo format guide',
      headers: ['Situation', 'Suggested format', 'Why it works'],
      rows: [
        ['No size requirement', '600 x 600 px, 1:1', 'Fits many digital resume and profile layouts'],
        ['Printed resume', '5 x 5 cm, 1:1', 'Visible without taking over the page'],
        ['Application form gives a size', 'Use the exact required size', 'The upload rule takes priority'],
        ['Country or employer discourages photos', 'Leave the photo out', 'Local hiring norms matter more than a generic template'],
      ],
      note: 'Resume photo expectations vary by country, role, and employer. Treat these as practical defaults, not universal rules.',
    },
    faqTitle: 'Resume photo FAQ',
    faq: [
      { question: 'Does every resume need a photo?', answer: 'No. Some countries and employers expect one, while others discourage it. Follow the job posting, local hiring norms, and application instructions.' },
      { question: 'What size should a resume photo be?', answer: 'If no size is provided, a square 600 x 600 pixel image or a 5 x 5 cm print version is a practical starting point.' },
      { question: 'Can I use an AI-generated resume photo?', answer: 'Yes, if it still looks like you, uses a natural crop, and avoids heavy retouching or an overproduced style.' },
      { question: 'Should my resume photo match LinkedIn?', answer: 'It can, but the resume version should usually be calmer. LinkedIn can tolerate a little more personality and profile visibility.' },
    ],
    cta: { heading: 'Create a resume-ready photo', description: 'Generate a professional portrait, then crop or resize it for the resume format you need.', label: 'Start with Magic-Headshot', href: '/upload' },
    links: [
      { label: 'Compare resume and LinkedIn photo choices', href: '/blog/resume-linkedin' },
      { label: 'Choose a professional profile photo', href: '/blog/profile-photo' },
      { label: 'Review AI headshot samples', href: '/sample' },
    ],
  },
  'resume-linkedin': {
    answerLabel: 'Direct answer',
    answerHeading: 'Should your resume photo and LinkedIn headshot be the same?',
    directAnswer: 'They can be the same if the photo is current, recognizable, and appropriately formal. Use a calmer crop for the resume and a profile-friendly square crop for LinkedIn when one image does not fit both contexts equally well.',
    quickFacts: [
      { label: 'Resume priority', value: 'Quiet document fit' },
      { label: 'LinkedIn priority', value: 'Small circular visibility' },
      { label: 'Shared requirement', value: 'High likeness' },
      { label: 'Useful export', value: 'Square high-resolution original' },
    ],
    table: {
      title: 'Resume photo vs LinkedIn headshot',
      headers: ['Use', 'Best crop', 'Style note', 'Check before publishing'],
      rows: [
        ['Resume', 'Small square or portrait crop', 'Calm, neutral, document-friendly', 'Does it support the layout without dominating it?'],
        ['LinkedIn', 'Square source for circular display', 'Clear face, warmer expression, visible at small size', 'Does the face still read in a feed or comment?'],
        ['Company bio', 'Consistent team crop', 'Matches the team page style', 'Does it fit beside other team portraits?'],
        ['Portfolio', 'Flexible crop', 'Can show slightly more personality', 'Does it match the work you want to attract?'],
      ],
      note: 'The same source portrait can produce multiple exports. Crop for the destination instead of forcing one file everywhere.',
    },
    faqTitle: 'Resume and LinkedIn photo FAQ',
    faq: [
      { question: 'Can I use my LinkedIn photo on my resume?', answer: 'Yes, if it is current, professional, and not too dramatic for the resume layout. Make a separate crop when the document needs it.' },
      { question: 'Which photo should be more formal?', answer: 'The resume photo usually benefits from a calmer, more restrained look. LinkedIn can be slightly warmer while still looking professional.' },
      { question: 'What crop works best for LinkedIn?', answer: 'Start with a high-resolution square image and leave enough room around the head so the circular crop does not cut off the face.' },
      { question: 'Should both photos show the same background?', answer: 'They do not have to, but both should feel believable for your industry and should not pull attention away from your face.' },
    ],
    cta: { heading: 'Make one portrait work in more places', description: 'Generate a realistic headshot, then choose calmer and warmer versions for different professional profiles.', label: 'Generate headshots', href: '/upload' },
    links: [
      { label: 'Resume photo generator guidance', href: '/blog/resume' },
      { label: 'LinkedIn headshot guidance', href: '/blog/linkedin' },
      { label: 'View credit packs', href: '/pricing' },
    ],
  },
  'profile-photo': {
    answerLabel: 'Direct answer',
    answerHeading: 'What makes a professional profile photo look trustworthy?',
    directAnswer: 'A trustworthy professional profile photo should make your face easy to recognize, keep the background simple, and match the tone of the platform where it appears. Start with a square, high-resolution crop so it works across LinkedIn, resumes, bios, and team pages.',
    quickFacts: [
      { label: 'Best source crop', value: 'Square, high resolution' },
      { label: 'Face priority', value: 'Recognizable at small size' },
      { label: 'Background', value: 'Simple and believable' },
      { label: 'Review test', value: 'Preview in final placement' },
    ],
    table: {
      title: 'Professional profile photo checklist',
      headers: ['Element', 'Good signal', 'Problem to avoid'],
      rows: [
        ['Expression', 'Relaxed and alert', 'A forced smile or blank studio stare'],
        ['Crop', 'Head and shoulders with breathing room', 'Face too small or chin clipped'],
        ['Background', 'Neutral office, studio, or clean color', 'A scene that competes with the face'],
        ['Lighting', 'Even and natural', 'Harsh shadows or over-smoothed skin'],
      ],
      note: 'Profile photos are judged in context. Always preview the image at the size and shape used by the platform.',
    },
    faqTitle: 'Professional profile photo FAQ',
    faq: [
      { question: 'What is the best size for a profile photo?', answer: 'A square high-resolution image is the safest source because many platforms crop profile photos into a square or circle.' },
      { question: 'Should a profile photo have a plain background?', answer: 'Usually yes. A simple background keeps attention on your face and makes the photo easier to reuse across professional contexts.' },
      { question: 'Can AI improve a profile photo?', answer: 'AI can help create a cleaner professional portrait, but the result should still preserve your face, age cues, and natural expression.' },
      { question: 'How do I choose between several headshots?', answer: 'Pick the one that looks most recognizable and believable in the final platform preview, not only the most polished full-size image.' },
    ],
    cta: { heading: 'Create a reusable profile photo', description: 'Generate several professional looks and keep the version that stays recognizable across platforms.', label: 'Create profile photos', href: '/upload' },
    links: [
      { label: 'Choose a LinkedIn headshot', href: '/blog/linkedin' },
      { label: 'Avoid common AI headshot mistakes', href: '/blog/mistakes' },
      { label: 'Compare sample results', href: '/sample' },
    ],
  },
  linkedin: {
    answerLabel: 'Direct answer',
    answerHeading: 'What kind of AI headshot works best for LinkedIn?',
    directAnswer: 'The best AI headshot for LinkedIn is recognizable, clear in a small circular crop, and polished without looking like a different person. Use a square source image, keep the eyes readable, and choose a background that supports your professional role.',
    quickFacts: [
      { label: 'Source crop', value: 'Square image' },
      { label: 'Display crop', value: 'Circular profile photo' },
      { label: 'Main test', value: 'Recognizable in comments' },
      { label: 'Style', value: 'Polished but believable' },
    ],
    table: {
      title: 'LinkedIn headshot selection guide',
      headers: ['Check', 'What to choose', 'Why'],
      rows: [
        ['Face visibility', 'Eyes and expression clear at small size', 'Most people see the image in feeds and comments'],
        ['Crop', 'Head and shoulders with margin', 'The circular crop needs extra space'],
        ['Background', 'Clean professional setting', 'It should not be more memorable than your face'],
        ['Likeness', 'Current, recognizable face', 'Trust drops when the image feels synthetic or outdated'],
      ],
      note: 'LinkedIn crops profile photos visually, so preview the result in a circular frame before publishing.',
    },
    faqTitle: 'LinkedIn AI headshot FAQ',
    faq: [
      { question: 'Can I use an AI headshot on LinkedIn?', answer: 'Yes, if it looks like you and presents a realistic professional version of your current appearance.' },
      { question: 'What size should I prepare for LinkedIn?', answer: 'Use a square high-resolution image as the source. The platform will display it in a circular profile crop.' },
      { question: 'What background works best for LinkedIn?', answer: 'A clean office, studio, or soft neutral background usually works better than a dramatic or busy scene.' },
      { question: 'How do I know if the headshot is too edited?', answer: 'Compare it with a recent selfie and ask whether a colleague would immediately recognize you on a call.' },
    ],
    cta: { heading: 'Generate LinkedIn-ready headshots', description: 'Create several realistic options and choose the one that still looks like you in a small profile crop.', label: 'Create LinkedIn headshots', href: '/upload' },
    links: [
      { label: 'Professional profile photo guide', href: '/blog/profile-photo' },
      { label: 'Resume versus LinkedIn photo', href: '/blog/resume-linkedin' },
      { label: 'See examples', href: '/sample' },
    ],
  },
  backgrounds: {
    answerLabel: 'Direct answer',
    answerHeading: 'What background is best for a professional headshot?',
    directAnswer: 'A professional headshot background should be simple, believable, and less noticeable than your face. Neutral studio colors, soft office scenes, and clean light backgrounds usually work better than dramatic locations or heavy visual effects.',
    quickFacts: [
      { label: 'Safest choices', value: 'White, gray, soft office' },
      { label: 'Avoid', value: 'Busy or theatrical scenes' },
      { label: 'Resume fit', value: 'Calm and low contrast' },
      { label: 'LinkedIn fit', value: 'Clear face first' },
    ],
    table: {
      title: 'Headshot background choices',
      headers: ['Background', 'Best for', 'Watch out for'],
      rows: [
        ['Light gray studio', 'Resumes, LinkedIn, company bios', 'Can feel flat if lighting is dull'],
        ['Soft office', 'Business profiles and team pages', 'Avoid clutter or fake-looking depth'],
        ['White or off-white', 'Clean profile and document use', 'Do not overexpose the face or shirt'],
        ['Dark studio', 'Executive or speaker profiles', 'Can look too dramatic for a resume'],
      ],
      note: 'Choose the background for the final destination, not just for how impressive it looks full screen.',
    },
    faqTitle: 'Professional headshot background FAQ',
    faq: [
      { question: 'Is a white background always best?', answer: 'No. White is versatile, but gray, soft office, or muted studio backgrounds can look more natural depending on the profile use.' },
      { question: 'Should a resume photo use a plain background?', answer: 'Usually yes. A quiet background helps the photo support the document instead of competing with the resume content.' },
      { question: 'Can the background look too artificial?', answer: 'Yes. Overly dramatic scenes, fake depth, or strong effects can make an AI headshot feel less trustworthy.' },
      { question: 'Should team photos use the same background?', answer: 'They should use a consistent style family, but not every image has to be identical. Consistency matters more than exact sameness.' },
    ],
    cta: { heading: 'Try cleaner headshot styles', description: 'Generate portraits with professional backgrounds that fit resumes, LinkedIn, and company pages.', label: 'Create headshots', href: '/upload' },
    links: [
      { label: 'Choose resume photo styling', href: '/blog/resume' },
      { label: 'Professional profile photo checklist', href: '/blog/profile-photo' },
      { label: 'Team photo consistency', href: '/blog/teams' },
    ],
  },
}

export type BlogAiIndexLocale = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh'

type AiIndexCopy = {
  answerLabel: string
  answerHeading: string
  factLabels: [string, string, string, string]
  formatValue: string
  tableTitle: string
  tableHeaders: [string, string]
  tableNote: string
  faqTitle: string
  faqAbout: string
  faqCheck: string
  faqCheckAnswer: string
  faqSectionQuestion: (heading: string) => string
  fallbackAudience: string
  fallbackAction: string
  ctaPhotoHeading: string
  ctaGenericHeading: string
  ctaPhotoDescription: string
  ctaGenericDescription: string
  nextPhotoLabel: string
  nextGenericLabel: string
  fallbackPhotoLinks: { label: string; href: string }[]
  fallbackGenericLinks: { label: string; href: string }[]
}

function localizedPath(locale: BlogAiIndexLocale, path: string) {
  return locale === 'en' ? path : `/${locale}${path}`
}

const aiIndexCopy: Record<BlogAiIndexLocale, AiIndexCopy> = {
  en: {
    answerLabel: 'Direct answer',
    answerHeading: 'The short answer',
    factLabels: ['Topic', 'Best for', 'Search intent', 'Format'],
    formatValue: 'Practical guide with examples',
    tableTitle: 'Article quick reference',
    tableHeaders: ['Topic', 'What to know'],
    tableNote: 'Use the detailed sections below for context, examples, and exceptions that may affect your situation.',
    faqTitle: 'Frequently asked questions',
    faqAbout: 'What is this guide about?',
    faqCheck: 'What should I check before using this advice?',
    faqCheckAnswer: 'Requirements can vary by platform, employer, country, or use case. Review the specific instructions that apply to your final submission.',
    faqSectionQuestion: (heading) => `What should I know about ${heading.toLowerCase()}?`,
    fallbackAudience: 'readers looking for a practical answer to this topic',
    fallbackAction: 'Use the guidance in this article and check the final result in its real destination.',
    ctaPhotoHeading: 'Continue with your photo workflow',
    ctaGenericHeading: 'Continue exploring the topic',
    ctaPhotoDescription: 'Use a focused photo tool or create a professional image after reviewing the guidance above.',
    ctaGenericDescription: 'Use the related guides and examples to turn this article into a practical next step.',
    nextPhotoLabel: 'Open photo tools',
    nextGenericLabel: 'Explore Magic-Headshot',
    fallbackPhotoLinks: [
      { label: 'Explore photo tools', href: '/photo-tools' },
      { label: 'Compare professional photo examples', href: '/sample' },
      { label: 'Create a professional image', href: '/upload' },
    ],
    fallbackGenericLinks: [
      { label: 'Read more guides', href: '/blog' },
      { label: 'Compare examples', href: '/sample' },
      { label: 'View Magic-Headshot options', href: '/pricing' },
    ],
  },
  zh: {
    answerLabel: '直接答案',
    answerHeading: '一句话回答',
    factLabels: ['主题', '适合', '搜索意图', '内容形式'],
    formatValue: '带规格与示例的实用指南',
    tableTitle: '文章速览',
    tableHeaders: ['主题', '关键要点'],
    tableNote: '具体例外和适用条件见下方详细章节，实际提交要求以官方说明为准。',
    faqTitle: '常见问题',
    faqAbout: '这篇指南主要解决什么问题？',
    faqCheck: '采用这些建议前需要确认什么？',
    faqCheckAnswer: '平台、雇主、国家和地区的要求并不一致。请以最终提交材料时的官方要求为准。',
    faqSectionQuestion: (heading) => `${heading}需要注意什么？`,
    fallbackAudience: '需要快速解决这一具体问题的读者',
    fallbackAction: '按照文中步骤处理后，在最终使用场景中预览并检查效果。',
    ctaPhotoHeading: '继续完成照片处理',
    ctaGenericHeading: '继续了解这个主题',
    ctaPhotoDescription: '看完说明后，可以直接裁剪证件照、更换背景、压缩文件或生成职业形象照。',
    ctaGenericDescription: '结合相关指南和示例，把这篇内容转化为下一步行动。',
    nextPhotoLabel: '打开图片工具',
    nextGenericLabel: '查看 Magic-Headshot',
    fallbackPhotoLinks: [
      { label: '图片工具', href: '/zh/photo-tools' },
      { label: '效果示例', href: '/zh/sample' },
      { label: '生成职业形象照', href: '/zh/upload' },
    ],
    fallbackGenericLinks: [
      { label: '查看更多指南', href: '/zh/blog' },
      { label: '效果示例', href: '/zh/sample' },
      { label: '点数与价格', href: '/zh/pricing' },
    ],
  },
  ja: {
    answerLabel: '直接回答',
    answerHeading: 'まず結論',
    factLabels: ['テーマ', '対象', '検索意図', '形式'],
    formatValue: '具体例と確認表付きの実用ガイド',
    tableTitle: '記事の早見表',
    tableHeaders: ['確認項目', '要点'],
    tableNote: '条件や例外は本文の詳細を確認してください。提出先の公式ルールが優先されます。',
    faqTitle: 'よくある質問',
    faqAbout: 'この記事で分かることは何ですか？',
    faqCheck: '利用前に確認すべき点は何ですか？',
    faqCheckAnswer: '必要なサイズや背景はプラットフォーム、勤務先、国、用途によって異なります。最終提出先の指定を確認してください。',
    faqSectionQuestion: (heading) => `${heading}で注意すべき点は？`,
    fallbackAudience: 'このテーマの実用的な答えをすぐに知りたい人',
    fallbackAction: '記事の手順を確認し、実際の提出先や表示サイズで最終結果を確認してください。',
    ctaPhotoHeading: '写真作業を続ける',
    ctaGenericHeading: '関連情報を確認する',
    ctaPhotoDescription: '説明を確認したあと、証明写真の切り抜き、背景変更、容量調整、プロフィール写真の作成に進めます。',
    ctaGenericDescription: '関連ガイドと作例を使って、次の実作業に進んでください。',
    nextPhotoLabel: '写真ツールを開く',
    nextGenericLabel: 'Magic-Headshotを見る',
    fallbackPhotoLinks: [
      { label: '写真ツール', href: '/ja/photo-tools' },
      { label: '仕上がり例', href: '/ja/sample' },
      { label: 'プロフィール写真を作成', href: '/ja/upload' },
    ],
    fallbackGenericLinks: [
      { label: 'ガイドをさらに読む', href: '/ja/blog' },
      { label: '仕上がり例を見る', href: '/ja/sample' },
      { label: '料金を確認', href: '/ja/pricing' },
    ],
  },
  es: {
    answerLabel: 'Respuesta directa',
    answerHeading: 'La respuesta breve',
    factLabels: ['Tema', 'Ideal para', 'Intención', 'Formato'],
    formatValue: 'Guía práctica con ejemplos',
    tableTitle: 'Referencia rápida del artículo',
    tableHeaders: ['Tema', 'Qué debes saber'],
    tableNote: 'Consulta las secciones siguientes para ver contexto, ejemplos y excepciones.',
    faqTitle: 'Preguntas frecuentes',
    faqAbout: '¿De qué trata esta guía?',
    faqCheck: '¿Qué debes comprobar antes de aplicar el consejo?',
    faqCheckAnswer: 'Los requisitos pueden variar según la plataforma, el país o el uso final. Revisa siempre las instrucciones oficiales de tu destino.',
    faqSectionQuestion: (heading) => `¿Qué debes saber sobre ${heading.toLowerCase()}?`,
    fallbackAudience: 'lectores que necesitan una respuesta práctica y rápida',
    fallbackAction: 'Aplica la guía y revisa el resultado en el tamaño y formato finales.',
    ctaPhotoHeading: 'Continúa con tu foto',
    ctaGenericHeading: 'Sigue explorando el tema',
    ctaPhotoDescription: 'Después de leer la guía, recorta, cambia el fondo, ajusta el peso o genera una foto profesional.',
    ctaGenericDescription: 'Usa las guías relacionadas y los ejemplos para dar el siguiente paso.',
    nextPhotoLabel: 'Abrir herramientas',
    nextGenericLabel: 'Ver Magic-Headshot',
    fallbackPhotoLinks: [
      { label: 'Herramientas de foto', href: '/es/photo-tools' },
      { label: 'Ejemplos', href: '/es/sample' },
      { label: 'Crear una foto profesional', href: '/es/upload' },
    ],
    fallbackGenericLinks: [
      { label: 'Leer más guías', href: '/es/blog' },
      { label: 'Ver ejemplos', href: '/es/sample' },
      { label: 'Consultar precios', href: '/es/pricing' },
    ],
  },
  fr: {
    answerLabel: 'Réponse directe',
    answerHeading: 'La réponse courte',
    factLabels: ['Sujet', 'Idéal pour', 'Intention', 'Format'],
    formatValue: 'Guide pratique avec exemples',
    tableTitle: 'Référence rapide de l’article',
    tableHeaders: ['Sujet', 'À retenir'],
    tableNote: 'Consultez les sections détaillées pour le contexte, les exemples et les exceptions.',
    faqTitle: 'Questions fréquentes',
    faqAbout: 'À quoi sert ce guide ?',
    faqCheck: 'Que vérifier avant d’utiliser ces conseils ?',
    faqCheckAnswer: 'Les exigences varient selon la plateforme, l’employeur, le pays ou l’usage final. Vérifiez les règles officielles de votre destination.',
    faqSectionQuestion: (heading) => `Que faut-il savoir sur ${heading.toLowerCase()} ?`,
    fallbackAudience: 'les lecteurs qui cherchent une réponse pratique immédiate',
    fallbackAction: 'Appliquez les étapes puis contrôlez le résultat au format et à la taille finales.',
    ctaPhotoHeading: 'Poursuivre le travail sur la photo',
    ctaGenericHeading: 'Continuer à explorer le sujet',
    ctaPhotoDescription: 'Après avoir lu le guide, recadrez, changez le fond, réduisez le poids ou créez un portrait professionnel.',
    ctaGenericDescription: 'Utilisez les guides et exemples associés pour passer à l’étape suivante.',
    nextPhotoLabel: 'Ouvrir les outils photo',
    nextGenericLabel: 'Découvrir Magic-Headshot',
    fallbackPhotoLinks: [
      { label: 'Outils photo', href: '/fr/photo-tools' },
      { label: 'Exemples', href: '/fr/sample' },
      { label: 'Créer un portrait professionnel', href: '/fr/upload' },
    ],
    fallbackGenericLinks: [
      { label: 'Lire plus de guides', href: '/fr/blog' },
      { label: 'Voir les exemples', href: '/fr/sample' },
      { label: 'Consulter les tarifs', href: '/fr/pricing' },
    ],
  },
  de: {
    answerLabel: 'Direkte Antwort',
    answerHeading: 'Die kurze Antwort',
    factLabels: ['Thema', 'Geeignet für', 'Suchabsicht', 'Format'],
    formatValue: 'Praxisnaher Leitfaden mit Beispielen',
    tableTitle: 'Kurzübersicht zum Artikel',
    tableHeaders: ['Thema', 'Wichtig zu wissen'],
    tableNote: 'Kontext, Beispiele und Ausnahmen stehen in den ausführlichen Abschnitten unten.',
    faqTitle: 'Häufige Fragen',
    faqAbout: 'Worum geht es in diesem Leitfaden?',
    faqCheck: 'Was sollte vor der Anwendung geprüft werden?',
    faqCheckAnswer: 'Anforderungen unterscheiden sich je nach Plattform, Arbeitgeber, Land oder Verwendungszweck. Prüfe die offiziellen Vorgaben deines Ziels.',
    faqSectionQuestion: (heading) => `Was sollte man über ${heading.toLowerCase()} wissen?`,
    fallbackAudience: 'Leser, die eine schnelle praktische Antwort suchen',
    fallbackAction: 'Wende die Schritte an und prüfe das Ergebnis in der endgültigen Größe und Platzierung.',
    ctaPhotoHeading: 'Mit der Bildbearbeitung weitermachen',
    ctaGenericHeading: 'Das Thema weiter vertiefen',
    ctaPhotoDescription: 'Nach dem Leitfaden kannst du zuschneiden, den Hintergrund ändern, die Dateigröße anpassen oder ein professionelles Porträt erstellen.',
    ctaGenericDescription: 'Nutze verwandte Leitfäden und Beispiele für den nächsten Schritt.',
    nextPhotoLabel: 'Fotowerkzeuge öffnen',
    nextGenericLabel: 'Magic-Headshot ansehen',
    fallbackPhotoLinks: [
      { label: 'Fotowerkzeuge', href: '/de/photo-tools' },
      { label: 'Beispiele', href: '/de/sample' },
      { label: 'Professionelles Foto erstellen', href: '/de/upload' },
    ],
    fallbackGenericLinks: [
      { label: 'Weitere Leitfäden', href: '/de/blog' },
      { label: 'Beispiele ansehen', href: '/de/sample' },
      { label: 'Preise prüfen', href: '/de/pricing' },
    ],
  },
}


export type BlogAiIndexSource = {
  title: string
  description: string
  intro: string
  category?: string
  keywords?: readonly string[]
  sections?: readonly { heading: string; body: string }[]
  enhancement?: {
    audience?: string
    searchIntent?: string
    uniqueAngle?: string
    actionSteps?: string[]
    internalLinks?: { href: string; label: string; reason: string }[]
  }
}

function buildGenericEnhancement(
  source: BlogAiIndexSource,
  locale: BlogAiIndexLocale,
): BlogAiIndexEnhancement {
  const copy = aiIndexCopy[locale]
  const title = source.title.trim()
  const description = source.description.trim()
  const intro = source.intro.trim()
  const details = source.enhancement || {}
  const audience = details.audience || copy.fallbackAudience
  const searchIntent = details.searchIntent || description
  const uniqueAngle = details.uniqueAngle || intro.split(/(?<=[.!?。！？])\s+/)[0] || description
  const actionStep = details.actionSteps?.[0] || copy.fallbackAction
  const sectionFacts = (source.sections || [])
    .map((section) => ({ heading: section.heading.trim(), summary: shortenFact(section.body) }))
    .filter((section) => section.heading && section.summary)
    .slice(0, 4)
  const photoTopic = /photo|headshot|portrait|resume|linkedin|background|image|crop|size|写真|履歴書|証明|背景|头像|职业照|证件照|简历/i.test(
    title + ' ' + description + ' ' + (source.keywords || []).join(' '),
  )
  const links = (details.internalLinks || [])
    .filter((link) => /^\/(?!api(?:\/|$)|dashboard(?:\/|$)|upload(?:\/|$)|generate(?:\/|$)|generations(?:\/|$)|login(?:\/|$)|auth(?:\/|$))/.test(link.href))
    .slice(0, 3)
    .map((link) => ({ label: link.label, href: localizeInternalHref(link.href, locale) }))
  const fallbackLinks = photoTopic ? copy.fallbackPhotoLinks : copy.fallbackGenericLinks
  const nextHref = localizedPath(locale, photoTopic ? '/photo-tools' : '/pricing')
  const nextLabel = photoTopic ? copy.nextPhotoLabel : copy.nextGenericLabel

  return {
    answerLabel: copy.answerLabel,
    answerHeading: copy.answerHeading,
    directAnswer: description || intro,
    quickFacts: [
      { label: copy.factLabels[0], value: source.category || title },
      { label: copy.factLabels[1], value: audience },
      { label: copy.factLabels[2], value: searchIntent },
      { label: copy.factLabels[3], value: copy.formatValue },
    ],
    table: {
      title: copy.tableTitle,
      headers: [...copy.tableHeaders],
      rows: (sectionFacts.length >= 2 ? sectionFacts : [
        { heading: copy.factLabels[0], summary: title },
        { heading: copy.factLabels[1], summary: audience },
        { heading: copy.factLabels[2], summary: uniqueAngle },
        { heading: copy.factLabels[3], summary: actionStep },
      ]).map((item) => [item.heading, item.summary]),
      note: copy.tableNote,
    },
    faqTitle: copy.faqTitle,
    faq: [
      { question: copy.faqAbout, answer: description || intro },
      ...(sectionFacts.slice(0, 2).map((section) => ({
        question: copy.faqSectionQuestion(section.heading),
        answer: section.summary,
      }))),
      { question: copy.faqCheck, answer: copy.faqCheckAnswer },
    ].slice(0, 4),
    cta: {
      heading: photoTopic ? copy.ctaPhotoHeading : copy.ctaGenericHeading,
      description: photoTopic ? copy.ctaPhotoDescription : copy.ctaGenericDescription,
      label: nextLabel,
      href: nextHref,
    },
    links: links.length > 0 ? links : fallbackLinks,
  }
}

function localizeInternalHref(href: string, locale: BlogAiIndexLocale) {
  if (locale === 'en' || new RegExp(`^/(?:es|fr|de|ja|zh)(?:/|$)`).test(href)) {
    return href
  }
  return `/${locale}${href}`
}

function shortenFact(value: string) {
  const clean = value.replace(/\s+/g, ' ').replace(/^[-*]\s*/, '').trim()
  if (clean.length <= 220) return clean
  const sentence = clean.match(/^.{80,220}?[.!?。！？](?:\s|$)/)?.[0]?.trim()
  return sentence || clean.slice(0, 217).trimEnd() + '...'
}

export function getBlogAiIndexEnhancement(
  slug: string,
  source?: BlogAiIndexSource,
  locale: BlogAiIndexLocale = 'en',
) {
  if (locale === 'en') {
    return englishEnhancements[slug] || (source ? buildGenericEnhancement(source, locale) : undefined)
  }
  return source ? buildGenericEnhancement(source, locale) : undefined
}
