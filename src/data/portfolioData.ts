/**
 * ============================================================================
 * PORTFOLIO CONTENT & CONFIGURATION (EDIT THIS FILE ON GITHUB)
 * ============================================================================
 * Edit your name, contact details, bilingual text (EN / नेपाली), and projects
 * directly in this file. When you commit changes to the `main` branch,
 * GitHub Actions automatically rebuilds and updates your live site.
 *
 * To replace photos:
 * 1. Upload your `.jpg` / `.png` / `.webp` files into `src/assets/images/`
 * 2. Update the `import ... from '../assets/images/...'` lines below
 * ============================================================================
 */

import heroLivingImg from '../assets/images/hero_living_kathmandu_1796133587697.jpg';
import portraitDesignerImg from '../assets/images/portrait_designer_1796133587749.jpg';
import showroomImg from '../assets/images/project_showroom_lalitpur_1796133589322.jpg';
import kitchenImg from '../assets/images/project_kitchen_patan_1796133589195.jpg';
import commercialImg from '../assets/images/project_commercial_thamel_1796133589456.jpg';
import siteExecutionImg from '../assets/images/project_site_execution_1796133591254.jpg';

export type Language = 'en' | 'ne';

export type ProjectCategory =
  | 'all'
  | 'showroom'
  | 'kitchen'
  | 'residential'
  | 'commercial'
  | 'site'
  | 'graphic'
  | 'beforeAfter';

export interface LocalizedText {
  en: string;
  ne: string;
}

export interface PortfolioProject {
  id: string;
  category: Exclude<ProjectCategory, 'all' | 'beforeAfter'>;
  hasBeforeAfter?: boolean;
  featured?: boolean;
  title: LocalizedText;
  subtitle: LocalizedText;
  location: LocalizedText;
  year: string;
  area: string;
  timeline: LocalizedText;
  scope: LocalizedText;
  materials: LocalizedText;
  summary: LocalizedText;
  executionNotes: LocalizedText;
  imageUrl?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  beforeLabel?: LocalizedText;
  afterLabel?: LocalizedText;
  isGraphicSpecimen?: boolean;
}

// ----------------------------------------------------------------------------
// 1. YOUR PROFILE & CONTACT INFO
// ----------------------------------------------------------------------------
export const STUDIO_PROFILE = {
  name: 'Prashant Tuladhar',
  initials: 'PT',
  monogram: 'PT Studio',
  role: {
    en: 'Interior Designer · Site Manager · Graphic Designer',
    ne: 'इन्टेरियर डिजाइनर · साइट म्यानेजर · ग्राफिक डिजाइनर',
  },
  location: {
    en: 'Kathmandu Valley, Nepal',
    ne: 'काठमाडौं उपत्यका, नेपाल',
  },
  serviceAreas: {
    en: 'Kathmandu · Lalitpur · Bhaktapur · Pokhara',
    ne: 'काठमाडौं · ललितपुर · भक्तपुर · पोखरा',
  },
  experienceYears: '8+',
  email: 'studio@prashanttuladhar.com.np',
  phone: '+977 980-112-4490',
  officeAddress: {
    en: 'Jhamsikhel, Lalitpur 44700, Nepal',
    ne: 'झम्सिखेल, ललितपुर ४४७००, नेपाल',
  },
  heroImage: heroLivingImg,
  portraitImage: portraitDesignerImg,
};

// ----------------------------------------------------------------------------
// 2. SITE HEADINGS, METRICS & BILINGUAL COPY
// ----------------------------------------------------------------------------
export const UI_COPY = {
  nav: {
    projects: { en: 'Selected Works', ne: 'परियोजनाहरू' },
    capabilities: { en: 'Capabilities', ne: 'सेवाहरू' },
    about: { en: 'Practice', ne: 'परिचय' },
    contact: { en: 'Contact', ne: 'सम्पर्क' },
    cta: { en: 'Start a Project', ne: 'परियोजना सुरु गर्नुहोस्' },
  },
  hero: {
    kicker: {
      en: 'Nepal Interior Architecture & Site Execution',
      ne: 'नेपाल इन्टेरियर आर्किटेक्चर तथा साइट व्यवस्थापन',
    },
    headline: {
      en: 'Spatial precision from blueprint to handover.',
      ne: 'नक्सादेखि हस्तान्तरणसम्म सूक्ष्म र सटिक कार्यसम्पादन।',
    },
    lead: {
      en: 'Approx. 8 years crafting residential, commercial, and showroom interiors across Nepal — pairing architectural discipline with hands-on site supervision and cohesive visual identity.',
      ne: 'विगत करिब ८ वर्षदेखि नेपालभर आवासीय, व्यावसायिक तथा शोरुम इन्टेरियर डिजाइन, साइट सुपरिवेक्षण र ग्राफिक पहिचान निर्माणमा समर्पित।',
    },
    primaryCta: { en: 'Explore Selected Works', ne: 'परियोजनाहरू हेर्नुहोस्' },
    secondaryCta: { en: 'Digital Card & QR', ne: 'डिजिटल कार्ड र QR' },
    heroCaptionTitle: {
      en: 'Dhapasi Ridge Residence',
      ne: 'धापासी रिज निवास',
    },
    heroCaptionMeta: {
      en: 'Residential Interior · Kathmandu · 3,400 sq.ft',
      ne: 'आवासीय इन्टेरियर · काठमाडौं · ३,४०० वर्ग फिट',
    },
  },
  metrics: [
    {
      value: '8+ Yrs',
      label: { en: 'Practice in Nepal', ne: 'नेपालमा कार्यअनुभव' },
    },
    {
      value: '42+',
      label: { en: 'Spaces Handed Over', ne: 'सम्पन्न परियोजनाहरू' },
    },
    {
      value: '100%',
      label: { en: 'Turnkey Site Supervision', ne: 'प्रत्यक्ष साइट सुपरिवेक्षण' },
    },
    {
      value: '4 Cities',
      label: { en: 'KTM · Lalitpur · Pokhara · Chitwan', ne: 'काठमाडौं · ललितपुर · पोखरा · चितवन' },
    },
  ],
  marqueeItems: {
    en: [
      'Residential Interiors',
      'Showroom Architecture',
      'Turnkey Site Management',
      'Bespoke Modular Kitchens',
      'Commercial Lounges',
      'Spatial Wayfinding & Graphics',
    ],
    ne: [
      'आवासीय इन्टेरियर',
      'शोरुम आर्किटेक्चर',
      'साइट व्यवस्थापन',
      'आधुनिक किचन डिजाइन',
      'व्यावसायिक स्थान',
      'ब्रान्ड र ग्राफिक डिजाइन',
    ],
  },
  portfolio: {
    eyebrow: { en: 'Selected Works', ne: 'छानिएका कार्यहरू' },
    heading: {
      en: 'Built environments & visual systems',
      ne: 'निर्मित स्थान तथा दृश्य पहिचान',
    },
    description: {
      en: 'Every project documents real spatial constraints, material honesty, and disciplined on-site execution across Nepal.',
      ne: 'प्रत्येक परियोजनाले नेपालको स्थानीय परिवेश, सामग्रीको गुणस्तर र अनुशासित साइट कार्यान्वयनलाई झल्काउँछ।',
    },
    viewCaseStudy: { en: 'Inspect Project', ne: 'विवरण हेर्नुहोस्' },
    beforeAfterTag: { en: 'Before & After Comparison', ne: 'पहिले र पछिको तुलना' },
  },
  categories: [
    { id: 'all' as ProjectCategory, label: { en: 'All Works', ne: 'सबै' } },
    { id: 'residential' as ProjectCategory, label: { en: 'Residential', ne: 'आवासीय' } },
    { id: 'showroom' as ProjectCategory, label: { en: 'Showroom', ne: 'शोरुम' } },
    { id: 'kitchen' as ProjectCategory, label: { en: 'Kitchen', ne: 'किचन' } },
    { id: 'commercial' as ProjectCategory, label: { en: 'Commercial', ne: 'व्यावसायिक' } },
    { id: 'site' as ProjectCategory, label: { en: 'Site Execution', ne: 'साइट व्यवस्थापन' } },
    { id: 'graphic' as ProjectCategory, label: { en: 'Graphic Design', ne: 'ग्राफिक डिजाइन' } },
    { id: 'beforeAfter' as ProjectCategory, label: { en: 'Before & After', ne: 'पहिले र पछि' } },
  ],
  about: {
    eyebrow: { en: 'Practice & Philosophy', ne: 'अभ्यास र दृष्टिकोण' },
    heading: {
      en: 'Design integrity backed by daily site accountability.',
      ne: 'दैनिक साइट जिम्मेवारीसहितको डिजाइन गुणस्तर।',
    },
    bio1: {
      en: 'Great drawings only matter if craftsmen, MEP teams, and material vendors can build them cleanly on site. Over the past 8 years across Kathmandu Valley and Pokhara, my practice has bridged concept design with day-to-day site engineering.',
      ne: 'कागजको सुन्दर नक्सा तब मात्र सार्थक हुन्छ जब साइटमा कारिगर, प्लम्बिङ-इलेक्ट्रिकल र सामग्री टोलीले त्यसलाई सटिक रूपमा उतार्छन्। विगत ८ वर्षदेखि मैले डिजाइन र निर्माण दुवै पक्षलाई जोड्दै आएको छु।',
    },
    bio2: {
      en: 'Alongside interior architecture and civil finish supervision, I design environmental graphics, wayfinding signage, and brand collateral so commercial and showroom spaces feel unified down to the final detail.',
      ne: 'इन्टेरियर र साइट व्यवस्थापनसँगै व्यावसायिक शोरुम र ब्रान्डका लागि साईनेज, वेफाइन्डिङ र ग्राफिक प्रणाली पनि तयार गर्छु।',
    },
    capabilitiesHeading: { en: 'Core Capabilities', ne: 'मुख्य विशेषज्ञता' },
    capabilities: [
      {
        num: '01',
        title: { en: 'Interior Architecture & Space Planning', ne: 'इन्टेरियर आर्किटेक्चर र स्पेस प्लानिङ' },
        desc: {
          en: 'Ergonomic layouts, natural daylight optimization, bespoke joinery drawings, and curated stone/timber material palettes for homes and studios.',
          ne: 'आवासीय तथा स्टुडियो स्थानका लागि कार्यकुशल लेआउट, प्राकृतिक उज्यालो, काठ तथा ढुङ्गाका सामग्री छनोट र विस्तृत नक्सा।',
        },
      },
      {
        num: '02',
        title: { en: 'Turnkey Site Management & Supervision', ne: 'टर्नकी साइट व्यवस्थापन र सुपरिवेक्षण' },
        desc: {
          en: 'BOQ cost control, MEP coordination, laser-aligned partition tolerances, vendor scheduling, and snag-free final handover.',
          ne: 'BOQ लागत नियन्त्रण, इलेक्ट्रिकल-प्लम्बिङ समन्वय, ठेकेदार तालिका र गुणस्तरीय अन्तिम हस्तान्तरण।',
        },
      },
      {
        num: '03',
        title: { en: 'Showrooms & Commercial Environments', ne: 'शोरुम र व्यावसायिक वातावरण' },
        desc: {
          en: 'High-impact product display plinths, architectural track lighting, acoustic wall systems, and customer flow choreography.',
          ne: 'उत्पादन प्रदर्शन प्लिन्थ, आधुनिक लाइटिङ, एकस्टिक वाल र ग्राहकको सहज आवागमन संरचना।',
        },
      },
      {
        num: '04',
        title: { en: 'Graphic Design & Spatial Wayfinding', ne: 'ग्राफिक डिजाइन र स्पेसियल वेफाइन्डिङ' },
        desc: {
          en: 'Architectural signage systems, brand identity guidelines, packaging, and print specifications integrated directly into built spaces.',
          ne: 'भवन र शोरुम सुहाउँदो साईनेज, ब्रान्ड पहिचान, र प्रिन्ट डिजाइन प्रणाली।',
        },
      },
    ],
  },
  contact: {
    eyebrow: { en: 'Start a Conversation', ne: 'परियोजना परामर्श' },
    heading: {
      en: 'Planning a residential build, showroom, or turnkey fit-out in Nepal?',
      ne: 'नेपालमा घर, शोरुम वा व्यावसायिक इन्टेरियर बनाउने योजना छ?',
    },
    subtitle: {
      en: 'Share your site location, approximate floor area, and target timeline. Site visits across Kathmandu Valley are scheduled within 48 hours.',
      ne: 'तपाईंको साइटको स्थान, क्षेत्रफल र समयसीमा पठाउनुहोस्। काठमाडौं उपत्यकाभित्र ४८ घण्टामा साइट भिजिट तय गरिन्छ।',
    },
    copyLink: { en: 'Copy Portfolio Link', ne: 'लिङ्क कपी गर्नुहोस्' },
    copied: { en: 'Link Copied', ne: 'लिङ्क कपी भयो' },
    openCard: { en: 'QR & Business Card', ne: 'QR र बिजनेस कार्ड' },
    form: {
      name: { en: 'Full Name', ne: 'पूरा नाम' },
      namePlaceholder: { en: 'e.g. Bikash Maharjan', ne: 'उदा. विकास महर्जन' },
      contactInfo: { en: 'Phone or Email', ne: 'फोन वा इमेल' },
      contactPlaceholder: { en: '+977 98... or name@domain.com', ne: '+977 98... वा इमेल' },
      service: { en: 'Project Scope', ne: 'परियोजनाको प्रकार' },
      location: { en: 'Site Location', ne: 'साइटको स्थान' },
      locationPlaceholder: { en: 'e.g. Sanepa, Lalitpur', ne: 'उदा. सानेपा, ललितपुर' },
      notes: { en: 'Project Brief & Approximate Area', ne: 'संक्षिप्त विवरण र क्षेत्रफल' },
      notesPlaceholder: {
        en: 'Share floor area (sq.ft), current site stage, or desired timeline...',
        ne: 'क्षेत्रफल (वर्ग फिट), हालको अवस्था र लक्षित समय उल्लेख गर्नुहोस्...',
      },
      submit: { en: 'Send Project Inquiry', ne: 'सन्देश पठाउनुहोस्' },
      sentTitle: { en: 'Inquiry Prepared', ne: 'विवरण सुरक्षित भयो' },
      sentBody: {
        en: 'Thank you. Your project brief has been formatted — reach out directly via phone or email below for an immediate site visit confirmation.',
        ne: 'धन्यवाद। तपाईंको परियोजना विवरण तयार छ — छिटो साइट भिजिटका लागि तलको फोन वा इमेलमा सिधै सम्पर्क गर्न सक्नुहुन्छ।',
      },
      sendAnother: { en: 'Send Another Inquiry', ne: 'अर्को विवरण पठाउनुहोस्' },
    },
  },
  footer: {
    tagline: {
      en: 'Crafting quiet, enduring residential, commercial, and showroom spaces across Nepal.',
      ne: 'नेपालभर दिगो, शान्त र सन्तुलित आवासीय तथा व्यावसायिक स्थानहरूको निर्माण।',
    },
    rights: {
      en: '© 2026 Prashant Tuladhar · Kathmandu, Nepal',
      ne: '© २०२६ प्रशान्त तुलाधर · काठमाडौं, नेपाल',
    },
  },
};

// ----------------------------------------------------------------------------
// 3. PORTFOLIO PROJECTS (ADD, REMOVE, OR EDIT ITEMS HERE)
// ----------------------------------------------------------------------------
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'dhapasi-ridge-residence',
    category: 'residential',
    featured: true,
    title: {
      en: 'Dhapasi Ridge Residence',
      ne: 'धापासी रिज निवास',
    },
    subtitle: {
      en: 'Teak joinery & Himalayan daylight living suite',
      ne: 'साल/सागौन काठ र हिमाली दृश्यसहितको बैठक कक्ष',
    },
    location: { en: 'Dhapasi, Kathmandu', ne: 'धापासी, काठमाडौं' },
    year: '2025',
    area: '3,400 sq.ft',
    timeline: { en: '7 Months Turnkey', ne: '७ महिना टर्नकी' },
    scope: {
      en: 'Interior Architecture · Custom Joinery · Site Supervision',
      ne: 'इन्टेरियर आर्किटेक्चर · कस्टम फर्निसिङ · साइट सुपरिवेक्षण',
    },
    materials: {
      en: 'Burma Teak, Honed Terrazzo, Powder-Coated MS Steel, Belgian Linen',
      ne: 'सागौन काठ, टेराजो फ्लोरिङ, ब्ल्याक स्टिल फ्रेम, लिनेन',
    },
    summary: {
      en: 'Designed around uninterrupted northern views toward Shivapuri and the Himalayan ridge, this residence pairs hand-carved timber paneling with seamless poured terrazzo flooring and slender steel fenestration.',
      ne: 'शिवपुरी र हिमाली श्रृंखलातर्फको दृश्यलाई केन्द्रमा राख्दै काठको प्यानलिङ, टेराजो भुइँ र फराकिलो सिसाको झ्यालहरूको सन्तुलनमा यो निवास तयार गरिएको हो।',
    },
    executionNotes: {
      en: 'Managed 14 on-site artisans, custom steel window fabrication tolerances within 2mm, and acoustic ceiling baffling integrated behind timber beams.',
      ne: '१४ जना कारिगरको टोली समन्वय, २ मिमी सटिकतामा स्टिल झ्याल जडान र काठको बिमभित्र एकस्टिक व्यवस्थापन।',
    },
    imageUrl: heroLivingImg,
  },
  {
    id: 'jhamsikhel-stone-gallery',
    category: 'showroom',
    title: {
      en: 'Jhamsikhel Stone & Light Gallery',
      ne: 'झम्सिखेल स्टोन एण्ड लाइट ग्यालरी',
    },
    subtitle: {
      en: 'Monolithic travertine plinths & architectural lighting',
      ne: 'ट्राभर्टिन डिस्प्ले र आधुनिक लाइटिङ शोरुम',
    },
    location: { en: 'Jhamsikhel, Lalitpur', ne: 'झम्सिखेल, ललितपुर' },
    year: '2025',
    area: '1,850 sq.ft',
    timeline: { en: '14 Weeks', ne: '१४ हप्ता' },
    scope: {
      en: 'Showroom Design · Lighting Plan · Site Execution',
      ne: 'शोरुम डिजाइन · लाइटिङ प्लान · साइट कार्यान्वयन',
    },
    materials: {
      en: 'Raw Travertine Blocks, Mineral Limewash Plaster, Brushed Brass, Microcement',
      ne: 'ट्राभर्टिन ढुङ्गा, लाइमवास प्लास्टर, ब्रास, माइक्रोसिमेन्ट',
    },
    summary: {
      en: 'A gallery-quiet architectural hardware and stone showroom designed to let raw textures and luminaire beam angles speak without visual clutter.',
      ne: 'सामाग्री र बत्तीको प्रकाशलाई शान्त ग्यालरी जस्तै प्रस्तुत गर्न अनावश्यक सजावट हटाएर प्राकृतिक ढुङ्गा र प्लास्टरको प्रयोग गरिएको छ।',
    },
    executionNotes: {
      en: 'Concealed 48V magnetic track channels within curved limewash ceiling coves and engineered heavy stone plinth load distribution.',
      ne: 'कर्भ सिलिङभित्र ४८V म्याग्नेटिक ट्र्याक लाइट जडान र भारी ढुङ्गाका प्लिन्थहरूको भार सन्तुलन।',
    },
    imageUrl: showroomImg,
  },
  {
    id: 'patan-courtyard-kitchen',
    category: 'kitchen',
    hasBeforeAfter: true,
    title: {
      en: 'Patan Courtyard Fluted Kitchen',
      ne: 'पाटन कोर्टयार्ड फ्लुटेड किचन',
    },
    subtitle: {
      en: 'Fluted teak joinery & honed black granite island',
      ne: 'फ्लुटेड काठ र होन्ड कालो ग्रेनाइट आइल्याण्ड',
    },
    location: { en: 'Patan, Lalitpur', ne: 'पाटन, ललितपुर' },
    year: '2024',
    area: '480 sq.ft',
    timeline: { en: '8 Weeks', ne: '८ हप्ता' },
    scope: {
      en: 'Kitchen Architecture · MEP Retrofit · Before & After Build',
      ne: 'किचन आर्किटेक्चर · प्लम्बिङ/इलेक्ट्रिकल · पहिले र पछि रूपान्तरण',
    },
    materials: {
      en: 'Fluted Nepali Teak, Honed Black Granite, Handmade Terracotta Tile, Brushed Brass',
      ne: 'फ्लुटेड सागौन काठ, कालो ग्रेनाइट, हस्तनिर्मित टायल, ब्रास',
    },
    summary: {
      en: 'Transformed an under-lit brick shell adjacent to a traditional Patan courtyard into a high-efficiency culinary workspace anchored by a mitered waterfall granite island.',
      ne: 'पाटनको पुरानो इँटाको संरचनालाई आधुनिक र उज्यालो भान्सामा रूपान्तरण गरिएको, जसमा कालो ग्रेनाइट आइल्याण्ड र परम्परागत टायलको संयोजन छ।',
    },
    executionNotes: {
      en: 'Full plumbing relocation, concealed downdraft ducting, and custom CNC-milled teak battens sealed against monsoon humidity.',
      ne: 'पाइपलाइन पुनर्संरचना, लुकेको चिम्नी डक्ट र मनसुन ओस प्रतिरोधी काठ फिनिसिङ।',
    },
    imageUrl: kitchenImg,
    beforeImageUrl: siteExecutionImg,
    afterImageUrl: kitchenImg,
    beforeLabel: { en: 'Raw Structural & Framing Stage', ne: 'निर्माण तथा फ्रेमिङ चरण' },
    afterLabel: { en: 'Completed Handover', ne: 'अन्तिम सम्पन्न अवस्था' },
  },
  {
    id: 'thamel-heritage-lounge',
    category: 'commercial',
    title: {
      en: 'Thamel Textile & Concept Lounge',
      ne: 'ठमेल टेक्सटाइल तथा कन्सेप्ट लाउन्ज',
    },
    subtitle: {
      en: 'Fair-faced concrete & acoustic oak commercial studio',
      ne: 'फेयर-फेस्ड कङ्क्रिट र ओक स्ल्याट व्यावसायिक स्टुडियो',
    },
    location: { en: 'Thamel, Kathmandu', ne: 'ठमेल, काठमाडौं' },
    year: '2024',
    area: '2,100 sq.ft',
    timeline: { en: '12 Weeks', ne: '१२ हप्ता' },
    scope: {
      en: 'Commercial Interior · Acoustic Treatment · Custom Steelwork',
      ne: 'व्यावसायिक इन्टेरियर · ध्वनि नियन्त्रण · कस्टम स्टिल कार्य',
    },
    materials: {
      en: 'Exposed Concrete, Vertical Oak Slats, Blackened Mild Steel, Hand-Dressed Slate',
      ne: 'एक्स्पोज्ड कङ्क्रिट, ओक काठ, ब्ल्याक स्टिल, स्लेट ढुङ्गा',
    },
    summary: {
      en: 'A flagship hospitality lounge and woven cashmere showcase overlooking historic Kathmandu rooftops, balancing raw concrete ceilings with warm oak acoustics.',
      ne: 'काठमाडौंका पुराना छतहरू देखिने यस व्यावसायिक लाउन्जमा कङ्क्रिटको आधुनिक रूप र न्यानो काठको ध्वनि-नियन्त्रक प्यानल जोडिएको छ।',
    },
    executionNotes: {
      en: 'Retrofitted conduit lighting runs neatly across existing structural slabs and delivered modular steel display bays in phased weekend shifts.',
      ne: 'पुरानो स्ल्याबमा सफा कन्ड्युट लाइटिङ जडान र चरणबद्ध समयमा स्टिल र्याक निर्माण।',
    },
    imageUrl: commercialImg,
  },
  {
    id: 'lazimpat-site-execution',
    category: 'site',
    hasBeforeAfter: true,
    title: {
      en: 'Lazimpat Corporate Floor Fit-Out',
      ne: 'लाजिम्पाट कर्पोरेट फ्लोर फिट-आउट',
    },
    subtitle: {
      en: 'Laser-leveled drywalls, MEP grid & material QA',
      ne: 'लेजर लेभल पार्टिसन, MEP र साइट गुणस्तर नियन्त्रण',
    },
    location: { en: 'Lazimpat, Kathmandu', ne: 'लाजिम्पाट, काठमाडौं' },
    year: '2025',
    area: '4,200 sq.ft',
    timeline: { en: '16 Weeks', ne: '१६ हप्ता' },
    scope: {
      en: 'Site Management · BOQ Procurement · Daily Progress Audits',
      ne: 'साइट व्यवस्थापन · BOQ खरिद · दैनिक गुणस्तर जाँच',
    },
    materials: {
      en: 'Kiln-Dried Timber Studs, Acoustic Gypsum, Natural Slate, Brushed Hardware',
      ne: 'सिजन्ड काठ फ्रेम, एकस्टिक जिप्सम, स्लेट ढुङ्गा, ब्रास हार्डवेयर',
    },
    summary: {
      en: 'End-to-end site management for a multi-zone architectural and advisory office, enforcing laser-datum tolerances and synchronized HVAC, data, and lighting rough-ins.',
      ne: 'बहु-क्षेत्रीय कार्यालय निर्माणको सुरुदेखि अन्त्यसम्म साइट सुपरिवेक्षण, जसमा एसी, नेटवर्किङ र लाइटिङको सटिक समन्वय गरियो।',
    },
    executionNotes: {
      en: 'Delivered 9 days ahead of baseline schedule with zero budget overrun through pre-staged stone and hardware sample sign-offs.',
      ne: 'पूर्व-स्वीकृत सामग्री नमूना र कडा तालिका पालनाले निर्धारित समयभन्दा ९ दिन अगावै सम्पन्न।',
    },
    imageUrl: siteExecutionImg,
    beforeImageUrl: siteExecutionImg,
    afterImageUrl: commercialImg,
    beforeLabel: { en: 'Active Partition & Laser Alignment', ne: 'फ्रेमिङ र लेजर लेभल चरण' },
    afterLabel: { en: 'Finished Executive Lounge', ne: 'सम्पन्न व्यावसायिक क्षेत्र' },
  },
  {
    id: 'himalayan-atelier-wayfinding',
    category: 'graphic',
    isGraphicSpecimen: true,
    title: {
      en: 'Sanga Spatial Wayfinding & Identity',
      ne: 'साँगा स्पेसियल वेफाइन्डिङ र पहिचान',
    },
    subtitle: {
      en: 'Architectural signage system, grid typography & print collateral',
      ne: 'भवन साईनेज प्रणाली, टाइपो-ग्रिड र ब्रान्ड गाइडलाइन',
    },
    location: { en: 'Bhaktapur & Kathmandu', ne: 'भक्तपुर र काठमाडौं' },
    year: '2024',
    area: '36 Signage Nodes',
    timeline: { en: '6 Weeks', ne: '६ हप्ता' },
    scope: {
      en: 'Graphic Design · Environmental Wayfinding · Fabrication Specs',
      ne: 'ग्राफिक डिजाइन · वेफाइन्डिङ साईनेज · उत्पादन नक्सा',
    },
    materials: {
      en: 'Etched Muntz Brass, Matte Anodized Aluminum, Cotton Rag Print Stock',
      ne: 'इच्ड ब्रास, एनोडाइज्ड आल्मुनियम, कटन प्रिन्ट पेपर',
    },
    summary: {
      en: 'Unified environmental graphics and bilingual Nepali/English architectural signage system engineered for a hillside cultural retreat and gallery.',
      ne: 'सांस्कृतिक रिट्रीट र ग्यालरीका लागि तयार गरिएको द्विभाषी (नेपाली/अङ्ग्रेजी) साईनेज र ब्रान्ड प्रणाली।',
    },
    executionNotes: {
      en: 'Prepared 1:1 CNC etching templates, mounting elevation heights for universal legibility, and vendor press-check supervision in Kathmandu.',
      ne: '१:१ CNC टेम्प्लेट, उचाइ मापदण्ड र काठमाडौंमै प्रिन्ट तथा मेटल इचिङ सुपरिवेक्षण।',
    },
  },
];
