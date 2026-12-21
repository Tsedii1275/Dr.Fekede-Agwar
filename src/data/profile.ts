import portrait from '@/Picture/Fekade20Agwar.webp';
import amharicFront from '@/Picture/amharic-front.jpg';
import amharicSpine from '@/Picture/amharic-spine.jpg';
import amharicBack from '@/Picture/amharic-back.jpg';
import englishBookCover from '@/Picture/61ET-To7GEL._AC_UF1000,1000_QL80_.jpg';
import healingValvesCoverImg from '@/Picture/healing-valves-cover.jpg';

export const portraitUrl = portrait;
export const healingValvesCover = healingValvesCoverImg;
export const originalPortraitUrl = 'https://vxt5gkbak4gsmnzy.public.blob.vercel-storage.com/Fekade%20Agwar.jpg';
export const navigation = [
  ['Overview', 'overview'], ['Biography', 'biography'], ['Career', 'career'],
  ['Recognition', 'recognition'], ['Publications', 'publications'], ['Media', 'media'],
  ['Healing Valves', 'healing-valves'], ['Contact', 'contact'],
] as const;
export const earlyLife = {
  title: 'Early Life & Formative Years',
  body: 'Dr. Fekede’s medical journey was shaped by Ethiopia’s critical shortage of specialized cardiac care and the significant burden of untreated cardiovascular disease. His early exposure to clinical medicine and surgical training motivated him to pursue one of the most technically demanding specialties in modern medicine. His formative professional years coincided with a period when complex cardiac procedures in Ethiopia were still heavily dependent on international surgical missions. This environment influenced his commitment to developing domestic surgical capability and training local expertise to address structural healthcare gaps.',
};
export const milestones = [
  { title: 'Chief Resident of General Surgery', description: 'Clinical responsibility and leadership in general surgery residency.' },
  { title: 'Department Head of Surgery', institution: 'Hawassa University', description: 'Academic and departmental leadership in surgical care.' },
  { title: 'Chief Adult and Pediatric Cardiac Surgeon', institution: 'Cardiac Center of Ethiopia', description: 'Specialist surgical care for adults and children.' },
  { title: 'Associate Professor of Surgery', institution: 'St. Paul Millennium Medical College', description: 'Teaching, surgical training, and contributions to academic medicine.' },
  { title: 'Adjunct Associate Professor', institution: 'Addis Ababa University College of Health Sciences', description: 'Supporting medical education and academic engagement.' },
  { title: 'Founder and Board Chairman', institution: 'Healing Valves Ethiopia', description: 'Advancing access to life-saving cardiac valve surgery for vulnerable children.' },
  { title: 'Locally led open-heart surgery', institution: 'Ethiopia', description: 'Contributing to sustainable programs delivered by fully local multidisciplinary teams.' },
];
export const expertise = [
  { title: 'Adult Cardiac Surgery', description: 'Specialist surgical care for adult patients with cardiac conditions.' },
  { title: 'Pediatric Cardiac Surgery', description: 'Cardiac surgical care for children, with a focus on access to treatment.' },
  { title: 'Rheumatic Heart Disease Surgery', description: 'Surgical treatment of rheumatic valvular heart disease.' },
  { title: 'Valve Repair and Replacement', description: 'Repair and replacement procedures for diseased heart valves.' },
  { title: 'Coronary Artery Bypass Grafting', description: 'Coronary artery bypass grafting (CABG), including combined valve procedures.' },
  { title: 'Complex Cardiac Tumor Surgery', description: 'Surgical treatment of complex cardiac tumors.' },
  { title: 'Research & Program Development', description: 'Surgical outcomes research and development of locally led cardiac surgery programs.' },
];
export const surgicalExperience = ['Coronary artery bypass grafting', 'Valve repair and replacement surgeries', 'Combined CABG and valve procedures', 'Redo valve surgeries', 'Surgical treatment of complex cardiac tumors'];
export const education = [
  { title: 'Subspecialty Fellowship in Adult and Pediatric Cardiac Surgery', institution: 'Narayana Institute of Cardiac Sciences, Bangalore, India', year: '2014–2017' },
  { title: 'Specialty Certificate in General Surgery', institution: 'Addis Ababa University, Addis Ababa, Ethiopia', year: '2012' },
  { title: 'Doctor of Medicine (MD)', institution: 'Gondar College of Medical Sciences, University of Gondar, Ethiopia', year: '2005' },
  { title: 'Clinical Research Training Certificate', institution: 'PASCAR Clinical Research Training Task Force', year: '2023' },
];
export interface ProfileAward {
  title: string;
  institution: string;
  dateLabel?: 'Date' | 'Year';
  date?: string;
  recognition?: string;
  category?: string;
}
export const awards: ProfileAward[] = [
  {
    title: 'AATS Foundation Recognition',
    institution: 'AATS Foundation',
    dateLabel: 'Date',
    date: 'May 2, 2025',
    recognition: 'Award recipient for distinguished accomplishments in fostering careers and developing leaders.',
  },
  {
    title: 'Health and Humanitarian Impact Award',
    institution: 'University of Gondar',
    dateLabel: 'Date',
    date: 'July 15, 2025',
    recognition: 'Contributions to healthcare access and humanitarian efforts.',
  },
  {
    title: 'Certificate of Special Recognition',
    institution: 'Ethiopian Ministry of Health',
    dateLabel: 'Date',
    date: 'November 2025',
    recognition: 'Outstanding professional contribution to the health sector during the 27th Annual Review Meeting in Jimma.',
  },
  {
    title: 'Ethiopian Medical Association Merit Award',
    institution: 'Ethiopian Medical Association',
    category: 'Young Influential Physician.',
  },
  {
    title: 'Rising Star Award',
    institution: 'People to People Global Ethiopian Diaspora Society',
    dateLabel: 'Year',
    date: '2021',
  },
];
export interface ProfileBook {
  title: string;
  description: string;
  year: string;
  coverImage?: string;
  spineImage?: string;
  backImage?: string;
  coverAlt?: string;
  coverWidth?: number;
  coverHeight?: number;
}
export const books: ProfileBook[] = [
  {
    title: 'የልብ ጠጋኙ ማስታወሻ',
    description: 'Memoir in Amharic',
    year: '2021',
    coverImage: amharicFront,
    spineImage: amharicSpine,
    backImage: amharicBack,
    coverAlt: 'Front cover of የልብ ጠጋኙ ማስታወሻ by Dr. Fekede Agwar Debel',
    coverWidth: 257,
    coverHeight: 377,
  },
  {
    title: 'Memoir of the Heart Surgeon',
    description: 'English version',
    year: '2023',
    coverImage: englishBookCover,
    coverAlt: 'Front cover of Memoir of the Heart Surgeon (English version) by Dr. Fekede Agwar',
    coverWidth: 667,
    coverHeight: 1000,
  },
];
export interface ProfilePublication {
  title: string;
  journal: string;
  year: string;
  authors?: string;
  doi?: string;
  url?: string;
  pubmedUrl?: string;
}
export const publications: ProfilePublication[] = [
  {
    title: 'Heart surgery by the locals in resource-limited settings: The experience from Ethiopia',
    journal: 'JTCVS Open',
    year: '2022',
    authors: 'Fekede Debel Agwar and Atnafu Mekonnen Tekleab',
    doi: '10.1016/j.xjon.2022.01.004',
    url: 'https://doi.org/10.1016/j.xjon.2022.01.004',
  },
  {
    title: 'Mature Teratoma in the Right Ventricle',
    journal: 'Annals of Thoracic Surgery',
    year: '2021',
    authors: 'Fekede D. Agwar and Tufa W. Gemechu',
    doi: '10.1016/j.athoracsur.2020.12.040',
    url: 'https://doi.org/10.1016/j.athoracsur.2020.12.040',
  },
  {
    title: 'Contemporary outcomes of aortic and mitral valve surgery for rheumatic heart disease in sub-Saharan Africa',
    journal: 'Journal of Thoracic and Cardiovascular Surgery',
    year: '2021',
    authors: 'Fekede Agwar is among the listed authors.',
    doi: '10.1016/j.jtcvs.2020.02.139',
    url: 'https://doi.org/10.1016/j.jtcvs.2020.02.139',
  },
  {
    title: 'Left ventricular aneurysm case study',
    journal: 'Annals of Thoracic Surgery',
    year: '2022',
  },
  {
    title: 'Analysis of the First 1000 Operations Performed by a Local Surgical Cardiac Team in Ethiopia: Challenges Faced and Lessons Learned.',
    journal: 'Annals of Thoracic Surgery',
    year: '2026',
    doi: '10.1016/j.athoracsur.2026.03.072',
    url: 'https://doi.org/10.1016/j.athoracsur.2026.03.072',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/41997521/',
  },
];
export const affiliations = [
  'World Society for Pediatric and Congenital Heart Surgery',
  'African Society of Pediatric and Congenital Cardiac Surgery',
  'Regional Governing Councilor (East Africa) — Pediatric and Congenital Cardiac Surgery, five-year service',
  'Ethiopian Medical Association', 'Ethiopian Surgical Society', 'Ethiopian Cardiac Society International',
];
export const conferences = [
  'Association for European Pediatric and Congenital Cardiology — Switzerland',
  'World Congress of Pediatric Cardiology and Cardiac Surgery — USA',
  'World Congress on Rheumatic Heart Disease',
  'World Summit for Pediatric and Congenital Heart Surgery — Italy',
];
export const engagementServices = ['Clinical cardiac surgery services', 'Academic teaching and surgical training', 'Cardiac surgery program development', 'Research collaboration in cardiothoracic surgery', 'NGO leadership in surgical access programs'];
export const beneficiaries = ['Cardiac patients requiring complex surgical care', 'Children affected by rheumatic heart disease', 'Economically disadvantaged patients needing cardiac surgery', 'Medical students and surgical trainees', 'Ethiopia’s developing cardiac surgery ecosystem'];

export interface ProfileVideo {
  title: string;
  url: string;
  publisher?: string;
  date?: string;
  description?: string;
}
// Add only supplied, verified video information. The first video is featured.
// Titles and publishers fetched from YouTube oEmbed for the supplied links.
export const videos: ProfileVideo[] = [
  {
    title: '"እድሜዬን የሚያሳጥረዉ ይህ አይነቱ የልብ ቀዶ ጥገና ይመስለኛል"…/ውሎ/ ከዶ/ር ፈቀደ አግዋር ጋር //እሁድን በኢቢኤስ//',
    url: 'https://youtu.be/6WVQLVHTEbE?si=aR4UXI5meGl89O9v',
    publisher: 'ebstv worldwide',
  },
  {
    title: 'ዶ/ር ፈቀደ አግዋር: የልብ ጠጋኙ ሀኪም | Dr. Fekede Agwar | Hakim | Surgery',
    url: 'https://youtu.be/xOygJac7stk?si=6cAEUt4GYhPO0wTD',
    publisher: 'Hakim',
  },
  {
    title: 'አለምን ያስደነቀው የልብ እጢ!! በተሳካ ሁኔታ ወጣ?// የልብ ጠጋኙ ማስታወሻ ፀኀፊ  በዶ/ር ፈቀደ አግዋር',
    url: 'https://youtu.be/7XnmoKZ6d6w?si=CxHeTDuyIQadxlnQ',
    publisher: 'ebstv worldwide',
  },
  {
    title: '"የፍርሃትን ጥግ ማየቴ አንድ ሺህ ፍርሃቶችን እንዳልፈራ ረድቶኛል" የልብ ቀዶ ጥገና ስፔሻሊስት ዶ/ር ፈቀደ አግዋር / HELEN SHOW/',
    url: 'https://youtu.be/mf-P0aLkD_o?si=8NFej78eNOWjpIjG',
    publisher: 'ebstv worldwide',
  },
  {
    title: 'ደረጃ መውጣት ነበር የናፈቀኝ ..በልብ ህመም ስትሰቃይ የነበረችው ቤቲ ሳቋ ተመልሷል..4 ሰዓት የፈጀ  ቀዶ ጥገና.. ዶክተር ፈቀደ  አግዋር ድንገት ከች',
    url: 'https://youtu.be/oFpkfG5Ipgs?si=-hIqGgyeEN9FK_0A',
    publisher: 'Seifu ON EBS',
  },
  {
    title: 'ከ400 በላይ ቀዶ ጥገናዎችን ከሰራው  የልብ ጠጋኙ ዶ/ር ፈቀደ አግዋር',
    url: 'https://youtu.be/NVYkTzcaFow?si=0_ksgJ9UJ-FUrYAx',
    publisher: 'EBC Entertainment',
  },
  {
    title: 'ውስብስብ የልብ ቀዶ ጥገናን በመምራት ፈር ቀዳጅ የሆኑ ሀኪም Etv | Ethiopia | News',
    url: 'https://youtu.be/bIz5LDk9CRE?si=5jKOhLkp1Oz9ku9J',
    publisher: 'EBC',
  },
  {
    title: "''በሳምንት ውስጥ ከምሰራቸው ሰርጀሪዎች አንዱን በነጻ ብሰራ በአመት ውስጥ 52 ሳምንት አለ'' - ዶ/ር ፈቃደ አግዋር | ጦቢያ @ArtsTvWorld",
    url: 'https://youtu.be/eG2fmw3S07g?si=qgjfJvPVA05nr8dz',
    publisher: 'Arts Tv World',
  },
  {
    title: 'Experience Sharing with Dr. Fekede Agwar Blue Health Ethiopia Webinar Part 1',
    url: 'https://youtu.be/DXV-1qh4kU0?si=acIuSkX_KLIo7ske',
    publisher: 'Blue Health Ethiopia',
  },
  {
    title: 'ዶ/ር ፈቀደ አግዋር (የልብ ቀዶ ጠጋኝ) በፋና ላምሮት',
    url: 'https://youtu.be/a2x1qwT4AeA?si=pSD7Kkacw12ZuXSL',
    publisher: 'Fana Television',
  },
  {
    title: 'New Life:Cardiac Center of Ethiopia/ Service/Technology',
    url: 'https://youtu.be/s__BFUekj6g?si=sJ8otkX2XD9yzcog',
    publisher: 'ebstv worldwide',
  },
  {
    title: 'Interview with Dr. Fekede Agwar',
    url: 'https://youtu.be/fyORNuRuf_A?si=mdeyN6lRAkyudZYl',
    publisher: 'Gibson School Systems',
  },
];
// Connect these only when actual destinations are supplied. Never use sample links.
export const contactDetails = {
  email: 'kefedb@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/fekede-agwar-02abb8174/',
};
export const youtubeChannelUrl: string | null = null;
export const healingValvesUrl: string | null = 'https://healingvalvesethiopiarhd.com/';
