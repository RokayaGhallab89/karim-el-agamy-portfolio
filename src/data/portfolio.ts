import doorCommercialSetImg from '../assets/images/door_commercial_set_1795968027980.jpg';
import doorInfoDeskBookImg from '../assets/images/door_info_desk_book_1795969031852.jpg';

export type DoorId = 'home' | 'work' | 'commercial' | 'bts' | 'info' | 'contact';

export type WorkCategory = 'COMMERCIAL' | 'BTS' | 'REELS' | 'PROMO';

export type ReelsGroup =
  | 'Magic Cell'
  | 'Interviews'
  | 'Infinix'
  | 'Food'
  | 'Clinic'
  | 'The Devil Palace'
  | 'Stocks'
  | 'Oraimo';

export type FoodSubfolder =
  | 'Sihatuk Falaahi'
  | 'Salah w Abdelfattah'
  | 'Roody'
  | 'Dayem'
  | 'سونستا'
  | 'Vetoria';

export type VerificationStatus = 'verified' | 'awaiting_url' | 'needs_review';

export interface DoorGrading {
  focusX: string;
  focusY: string;
  baseScale?: number;
  hoverScale: number;
  restOverlayOpacity: number;
  hoverOverlayOpacity: number;
  restFilter: string;
  hoverFilter: string;
  dimFilter: string;
  vignetteGradient: string;
}

export interface DoorItem {
  id: DoorId;
  index: string;
  title: string;
  subtitle: string;
  route: string;
  image: string;
  imageSrcSet?: string;
  imageAlt: string;
  grading: DoorGrading;
}

export interface ProjectCredit {
  role: string;
  name: string;
}

export interface ProjectGalleryAsset {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: WorkCategory;
  subcategory?: string;
  parentGroup?: ReelsGroup;
  platform: 'vimeo' | 'youtube' | null;
  videoId: string | null;
  videoUrl: string | null;
  thumbnailUrl: string;
  thumbnailSrcSet?: string;
  fallbackThumbnailUrl?: string;
  aspectRatio: '16:9' | '9:16';
  client?: string;
  agency?: string;
  editor?: string;
  duration?: string;
  uploadDate?: string;
  originalFilename?: string;
  description: string;
  credits: ProjectCredit[];
  galleryAssets?: ProjectGalleryAsset[];
  verificationStatus: VerificationStatus;
  isPublished: boolean;
  provisionalCategoryNote?: string;
}

export interface UnpublishedProjectRecord {
  id: string;
  title: string;
  originalFilename?: string;
  category: WorkCategory | 'SHOWREEL';
  parentGroup?: ReelsGroup;
  subcategory?: FoodSubfolder | string;
  verificationStatus: VerificationStatus;
  notes?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  responsibilities: string[];
}

export interface EducationRecord {
  institution: string;
  faculty: string;
  academicResult: string;
  graduationProject: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface BtsItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  aspect: 'wide' | 'portrait';
}

const vimeoThumb = (hash: string) =>
  `https://i.vimeocdn.com/video/${hash}-d_1920?region=us`;

const vimeoSrcSet = (hash: string) =>
  [
    `https://i.vimeocdn.com/video/${hash}-d_640?region=us 640w`,
    `https://i.vimeocdn.com/video/${hash}-d_1280?region=us 1280w`,
    `https://i.vimeocdn.com/video/${hash}-d_1920?region=us 1920w`,
  ].join(', ');

const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const ytFallbackThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const ytSrcSet = (id: string) =>
  [
    `https://i.ytimg.com/vi/${id}/hqdefault.jpg 480w`,
    `https://i.ytimg.com/vi/${id}/sddefault.jpg 640w`,
    `https://i.ytimg.com/vi/${id}/maxresdefault.jpg 1280w`,
  ].join(', ');

export const assets = {
  cvPdf: '/Karim_El_Agamy_CV.pdf',
  photos: {
    doorHome: '/assets/aistudio/door-home-karim-portrait_c00489c0.jpg',
    doorWork: '/assets/aistudio/door-work-editing-montage_886bca8e.jpg',
    doorInfo: '/assets/aistudio/door-info-karim-workspace-portrait_4043ddb0.jpg',
    doorBts: '/assets/aistudio/door-bts-editing-session_3ce3597a.jpg',
    btsWorkstation: '/assets/aistudio/door-education-editor-workstation_cc155e43.jpg',
    doorContact: '/assets/aistudio/ChatGPT_Image_Nov_23__2026__05_02_12_PM-1_2ee057ed.png',
    infoPortrait: '/assets/aistudio/ChatGPT_Image_Nov_23__2026__05_02_12_PM-1_2ee057ed.png',
  },
} as const;

export const profile = {
  name: 'Karim El Agamy',
  monogram: 'KARIM EL AGAMY',
  title: 'Senior Video Editor',
  location: 'Cairo, Egypt',
  experienceYears: '7+ years',
  tagline: 'Crafting impactful visual stories, one frame at a time.',
  summary:
    'Senior Video Editor with 7+ years of experience delivering commercials, promos, and branded content for agencies and clients. Skilled in storytelling, color correction, and motion graphics, with a proven ability to lead editing projects from concept to final delivery. Known for attention to detail, creativity under pressure, and turning complex briefs into impactful visual stories.',
  email: 'karimelagamy93@gmail.com',
  phoneDisplay: '011 2947 2007',
  phoneHref: 'tel:+201129472007',
  whatsappBaseUrl: 'https://wa.me/201129472007',
  cvUrl: assets.cvPdf,
  cvFilename: 'Karim_El_Agamy_CV.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/karim-elagamy1993/',
    vimeo: 'https://vimeo.com/karimelagamy93',
    youtube: 'https://www.youtube.com/@WUNDERBARKIMOoO',
    googleDrive: 'https://drive.google.com/drive/folders/1JPxqF81kiq5SXIMKIUsNgcaU8eMxXE4p',
  },
} as const;

export const showreel = {
  id: 'showreel-2024',
  title: 'Simple Showreel 2024',
  subtitle: 'Verified Showreel · Vimeo',
  platform: 'vimeo' as const,
  videoId: '997379464',
  videoUrl: 'https://vimeo.com/997379464',
  thumbnailUrl: vimeoThumb(
    '1913515512-48e4364a05b6a24f5b4b1c3a3a14590242098db9c04f42ef463ece5a53b4b8f3'
  ),
  thumbnailSrcSet: vimeoSrcSet(
    '1913515512-48e4364a05b6a24f5b4b1c3a3a14590242098db9c04f42ef463ece5a53b4b8f3'
  ),
  duration: '00:22',
  uploadDate: '2024',
  verificationStatus: 'verified' as VerificationStatus,
};

export function isPlayableVideo(item: {
  platform?: 'vimeo' | 'youtube' | null;
  videoId?: string | null;
  verificationStatus?: VerificationStatus;
}): item is {
  platform: 'vimeo' | 'youtube';
  videoId: string;
  verificationStatus?: VerificationStatus;
} {
  if (!item.platform || !item.videoId) return false;
  if (item.verificationStatus && item.verificationStatus !== 'verified') return false;
  if (item.platform === 'vimeo') return /^\d{6,12}$/.test(item.videoId.trim());
  if (item.platform === 'youtube') return /^[A-Za-z0-9_-]{11}$/.test(item.videoId.trim());
  return false;
}

export function getWatchFallbackUrl(
  platform: 'vimeo' | 'youtube' | null | undefined,
  videoUrl?: string | null
): { href: string; label: string } {
  if (videoUrl && /^https?:\/\//i.test(videoUrl)) {
    const inferredPlatform =
      platform ?? (videoUrl.includes('youtube') || videoUrl.includes('youtu.be') ? 'youtube' : 'vimeo');
    return {
      href: videoUrl,
      label: inferredPlatform === 'youtube' ? 'Watch on YouTube' : 'Watch on Vimeo',
    };
  }
  if (platform === 'youtube') {
    return { href: profile.social.youtube, label: 'Watch on YouTube' };
  }
  return { href: profile.social.vimeo, label: 'Watch on Vimeo' };
}

export const doors: DoorItem[] = [
  {
    id: 'home',
    index: '01',
    title: 'HOME',
    subtitle: 'Introduction & Showreel',
    route: '/?view=intro',
    image: '/assets/aistudio/ChatGPT_Image_Nov_23__2026__05_02_13_PM-2_a944359e.png',
    imageAlt:
      'Editorial studio portrait of Karim El Agamy seated at his desk in a navy dotted shirt with warm amber lighting',
    grading: {
      focusX: '30%',
      focusY: '24%',
      baseScale: 1.32,
      hoverScale: 1.045,
      restOverlayOpacity: 0.78,
      hoverOverlayOpacity: 0.45,
      restFilter: 'contrast(1.04) brightness(0.88)',
      hoverFilter: 'contrast(1.06) saturate(1.08) brightness(1.06)',
      dimFilter: 'saturate(0.5) contrast(0.9) brightness(0.28)',
      vignetteGradient:
        'linear-gradient(180deg, rgba(8,9,11,0.72) 0%, rgba(8,9,11,0.06) 24%, rgba(8,9,11,0.10) 58%, rgba(8,9,11,0.90) 84%, rgba(8,9,11,0.98) 100%)',
    },
  },
  {
    id: 'work',
    index: '02',
    title: 'WORK',
    subtitle: 'Commercial · BTS · Reels · Promo',
    route: '/work',
    image: '/assets/aistudio/02_work_background_21883aee.jpg',
    imageAlt: 'Cinematic film strip montage collage of Karim El Agamy edited frames',
    grading: {
      focusX: '50%',
      focusY: '50%',
      hoverScale: 1.05,
      restOverlayOpacity: 0.78,
      hoverOverlayOpacity: 0.45,
      restFilter: 'contrast(1.05) sepia(0.08) brightness(0.86)',
      hoverFilter: 'contrast(1.08) sepia(0.05) saturate(1.1) brightness(1.06)',
      dimFilter: 'saturate(0.45) contrast(0.9) brightness(0.28)',
      vignetteGradient:
        'linear-gradient(180deg, rgba(8,9,11,0.74) 0%, rgba(8,9,11,0.08) 24%, rgba(8,9,11,0.12) 58%, rgba(8,9,11,0.92) 84%, rgba(8,9,11,0.98) 100%)',
    },
  },
  {
    id: 'commercial',
    index: '03',
    title: 'COMMERCIAL',
    subtitle: 'Campaigns & brand films',
    route: '/commercial',
    image: doorCommercialSetImg,
    imageAlt:
      'Commercial film set inside a dark soundstage lit by a warm amber tungsten overhead softbox and camera on dolly',
    grading: {
      focusX: '50%',
      focusY: '44%',
      hoverScale: 1.045,
      restOverlayOpacity: 0.78,
      hoverOverlayOpacity: 0.45,
      restFilter: 'contrast(1.04) brightness(0.88)',
      hoverFilter: 'contrast(1.06) saturate(1.08) brightness(1.06)',
      dimFilter: 'saturate(0.5) contrast(0.9) brightness(0.28)',
      vignetteGradient:
        'linear-gradient(180deg, rgba(8,9,11,0.72) 0%, rgba(8,9,11,0.06) 24%, rgba(8,9,11,0.10) 58%, rgba(8,9,11,0.90) 84%, rgba(8,9,11,0.98) 100%)',
    },
  },
  {
    id: 'bts',
    index: '04',
    title: 'BTS',
    subtitle: 'Editing suite & process',
    route: '/bts',
    image: assets.photos.doorBts,
    imageAlt:
      'Karim at his editing suite, working on a timeline in post-production',
    grading: {
      focusX: '50%',
      focusY: '42%',
      hoverScale: 1.045,
      restOverlayOpacity: 0.78,
      hoverOverlayOpacity: 0.45,
      restFilter: 'contrast(1.04) brightness(0.88)',
      hoverFilter: 'contrast(1.06) saturate(1.08) brightness(1.06)',
      dimFilter: 'saturate(0.5) contrast(0.9) brightness(0.28)',
      vignetteGradient:
        'linear-gradient(180deg, rgba(8,9,11,0.72) 0%, rgba(8,9,11,0.06) 24%, rgba(8,9,11,0.10) 58%, rgba(8,9,11,0.90) 84%, rgba(8,9,11,0.98) 100%)',
    },
  },
  {
    id: 'info',
    index: '05',
    title: 'INFO',
    subtitle: 'Experience, skills & CV',
    route: '/info',
    image: doorInfoDeskBookImg,
    imageAlt:
      'Video editing desk with calibrated monitor displaying a graded timeline, studio headphones, and matte black notebook embossed with KARIM EL AGAMY under warm golden lamp lighting',
    grading: {
      focusX: '50%',
      focusY: '42%',
      hoverScale: 1.045,
      restOverlayOpacity: 0.78,
      hoverOverlayOpacity: 0.45,
      restFilter: 'contrast(1.04) brightness(0.88)',
      hoverFilter: 'contrast(1.06) saturate(1.08) brightness(1.06)',
      dimFilter: 'saturate(0.5) contrast(0.9) brightness(0.28)',
      vignetteGradient:
        'linear-gradient(180deg, rgba(8,9,11,0.72) 0%, rgba(8,9,11,0.06) 24%, rgba(8,9,11,0.10) 58%, rgba(8,9,11,0.90) 84%, rgba(8,9,11,0.98) 100%)',
    },
  },
  {
    id: 'contact',
    index: '06',
    title: 'CONTACT',
    subtitle: 'Cairo · Inquiries & Links',
    route: '/contact',
    image: '/assets/aistudio/ChatGPT_Image_Nov_23__2026__05_02_12_PM-1_2ee057ed.png',
    imageAlt:
      'Studio portrait of Karim El Agamy in a navy blazer and light collared shirt with hands folded and warm amber rim light against a dark blue wall',
    grading: {
      focusX: '54%',
      focusY: '30%',
      hoverScale: 1.045,
      restOverlayOpacity: 0.78,
      hoverOverlayOpacity: 0.45,
      restFilter: 'contrast(1.04) brightness(0.88)',
      hoverFilter: 'contrast(1.06) saturate(1.08) brightness(1.06)',
      dimFilter: 'saturate(0.5) contrast(0.9) brightness(0.28)',
      vignetteGradient:
        'linear-gradient(180deg, rgba(8,9,11,0.72) 0%, rgba(8,9,11,0.06) 24%, rgba(8,9,11,0.10) 58%, rgba(8,9,11,0.90) 84%, rgba(8,9,11,0.98) 100%)',
    },
  },
];

export const navigation = [
  { label: 'Work', path: '/work', doorId: 'work' as DoorId },
  { label: 'Commercial', path: '/commercial', doorId: 'commercial' as DoorId },
  { label: 'BTS', path: '/bts', doorId: 'bts' as DoorId },
  { label: 'Info', path: '/info', doorId: 'info' as DoorId },
  { label: 'Contact', path: '/contact', doorId: 'contact' as DoorId },
];

export const workCategories: {
  id: WorkCategory;
  label: string;
  description: string;
}[] = [
  {
    id: 'COMMERCIAL',
    label: 'COMMERCIAL',
    description: 'Commercial campaigns, TV advertisements, and branded agency films.',
  },
  {
    id: 'BTS',
    label: 'BTS',
    description: 'Behind-the-scenes production edits and on-set coverage cuts.',
  },
  {
    id: 'REELS',
    label: 'REELS',
    description: 'Nested reels organized across client folders and food campaign series.',
  },
  {
    id: 'PROMO',
    label: 'PROMO',
    description: 'Promotional spots, launch trailers, and campaign teasers.',
  },
];

export const reelsGroups: ReelsGroup[] = [
  'Infinix',
  'Magic Cell',
  'Interviews',
  'Food',
  'Clinic',
  'The Devil Palace',
  'Stocks',
  'Oraimo',
];

export const foodSubfolders: FoodSubfolder[] = [
  'Sihatuk Falaahi',
  'Salah w Abdelfattah',
  'Roody',
  'Dayem',
  'سونستا',
  'Vetoria',
];

export const projects: ProjectItem[] = [
  // ================= COMMERCIAL (Vimeo Verified) =================
  {
    id: 'vimeo-966013785',
    title: 'Vim Hair Clinic — Advertising',
    slug: 'vim-hair-clinic-advertising',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '966013785',
    videoUrl: 'https://vimeo.com/966013785',
    thumbnailUrl: vimeoThumb(
      '1878875640-cad5ec3de54088635b7817f54c5bde8ccb1e1af094bcb48cec1fb695932c816d'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1878875640-cad5ec3de54088635b7817f54c5bde8ccb1e1af094bcb48cec1fb695932c816d'
    ),
    aspectRatio: '16:9',
    client: 'Vim Hair Clinic',
    agency: 'Servix',
    editor: 'Karim El Agamy',
    duration: '00:51',
    uploadDate: '2024',
    description:
      'Commercial advertising spot for Vim Hair Clinic produced through Servix Advertising Agency and edited by Karim El Agamy.',
    credits: [
      { role: 'Agency', name: 'Servix' },
      { role: 'Editor', name: 'Karim El Agamy' },
      { role: 'Director / Producer', name: 'Ahmed Elawady' },
      { role: 'DOP', name: 'Mario Ghaly' },
      { role: 'Production Designer', name: 'Raywan Mohamed' },
      { role: 'Stylist', name: 'Amina Reda' },
      { role: 'Assistant Producer', name: 'Eslam Elshahat' },
      { role: 'Copywriter', name: 'Mohamed Sherkawy' },
      { role: 'Voice Over', name: 'Mostafa Aziz' },
      { role: 'Graphics', name: 'Mahmoud Reda' },
      { role: 'Mixing', name: 'Eslam Elshahat' },
    ],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-956632307',
    title: 'Turath',
    slug: 'turath',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '956632307',
    videoUrl: 'https://vimeo.com/956632307',
    thumbnailUrl: vimeoThumb(
      '1868341009-320bd852f6cf2f074876a13bbb6fc2d0ac6bba18d37733ad303f307063a09d32'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1868341009-320bd852f6cf2f074876a13bbb6fc2d0ac6bba18d37733ad303f307063a09d32'
    ),
    aspectRatio: '16:9',
    client: 'Turath Real Estate',
    agency: 'Servix',
    editor: 'Karim El Agamy',
    duration: '00:55',
    uploadDate: '2024',
    description:
      'Real estate commercial for Turath Real Estate (تراث العقارية), delivered with Servix Advertising Agency and edited by Karim El Agamy.',
    credits: [
      { role: 'Client', name: 'Turath Real Estate' },
      { role: 'Agency', name: 'Servix' },
      { role: 'Editor', name: 'Karim El Agamy' },
      { role: 'Director / Producer', name: 'Ahmed Elawady' },
      { role: 'DOP', name: 'Mario Ghaly' },
      { role: 'Art Director', name: 'Raywan Mohamed' },
      { role: 'Colourist', name: 'Mahmoud Esam' },
      { role: 'VFX Compositing', name: 'Hagar Shawky' },
      { role: 'Graphics', name: 'Mahmoud Reda' },
      { role: 'Voice Over', name: 'Sief Ali' },
      { role: 'Mixing', name: 'Eslam Elshahat' },
    ],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-946600399',
    title: 'Markiz 2/2',
    slug: 'markiz-2-2',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '946600399',
    videoUrl: 'https://vimeo.com/946600399',
    thumbnailUrl: vimeoThumb(
      '1852764210-66d2862671d4b0a3301345d98c20251751856e23fd73a617b7ab5f510003fdc6'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1852764210-66d2862671d4b0a3301345d98c20251751856e23fd73a617b7ab5f510003fdc6'
    ),
    aspectRatio: '16:9',
    client: 'Markiz Silver',
    agency: 'Servix',
    editor: 'Karim El Agamy',
    duration: '00:43',
    uploadDate: '2024',
    description:
      'Commercial film 2/2 for Markiz Silver, produced with Servix Advertising Agency and edited by Karim El Agamy.',
    credits: [
      { role: 'Client', name: 'Markiz Silver' },
      { role: 'Agency', name: 'Servix' },
      { role: 'Editor', name: 'Karim El Agamy' },
      { role: 'Director', name: 'Ahmed Elawady' },
      { role: 'DOP', name: 'Omar Lasheen' },
      { role: 'Producer', name: 'Karim M. Elmubarak' },
      { role: 'Art Director', name: 'Sara Mohamed Ayman' },
      { role: 'Colouring', name: 'Sylvia Kamel' },
      { role: 'Graphics', name: 'Mahmoud Reda' },
      { role: 'Voice Over', name: 'Ashraf Eid' },
    ],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= BTS (YouTube Verified Matches) =================
  {
    id: 'yt--DJk4O5wCOo',
    title: 'Alma Clinic — BTS',
    slug: 'alma-clinic-bts',
    category: 'BTS',
    platform: 'youtube',
    videoId: '-DJk4O5wCOo',
    videoUrl: 'https://www.youtube.com/watch?v=-DJk4O5wCOo',
    thumbnailUrl: ytThumb('-DJk4O5wCOo'),
    thumbnailSrcSet: ytSrcSet('-DJk4O5wCOo'),
    fallbackThumbnailUrl: ytFallbackThumb('-DJk4O5wCOo'),
    aspectRatio: '16:9',
    originalFilename: 'Alma Clinic.mp4',
    description:
      'Behind-the-scenes edit for Alma Clinic ("BTS Alma Clinic") from Karim El Agamy’s YouTube archive.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-sH34SrB-CF0',
    title: 'Markiz — BTS',
    slug: 'markiz-bts',
    category: 'BTS',
    platform: 'youtube',
    videoId: 'sH34SrB-CF0',
    videoUrl: 'https://www.youtube.com/shorts/sH34SrB-CF0',
    thumbnailUrl: ytThumb('sH34SrB-CF0'),
    thumbnailSrcSet: ytSrcSet('sH34SrB-CF0'),
    fallbackThumbnailUrl: ytFallbackThumb('sH34SrB-CF0'),
    aspectRatio: '9:16',
    originalFilename: 'Markiz.mp4',
    description:
      'Vertical behind-the-scenes cut for Markiz ("BTS Markiz 2") published on Karim El Agamy’s YouTube Shorts.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= PROMO (YouTube Verified Matches) =================
  {
    id: 'yt-ptUWEqVuHvE',
    title: 'The Corner',
    slug: 'the-corner',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'ptUWEqVuHvE',
    videoUrl: 'https://www.youtube.com/watch?v=ptUWEqVuHvE',
    thumbnailUrl: ytThumb('ptUWEqVuHvE'),
    thumbnailSrcSet: ytSrcSet('ptUWEqVuHvE'),
    fallbackThumbnailUrl: ytFallbackThumb('ptUWEqVuHvE'),
    aspectRatio: '16:9',
    description: 'Promotional edit for The Corner from Karim El Agamy’s YouTube channel.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-F3-N4EUXYh4',
    title: 'Buon Pasto — Promo',
    slug: 'buon-pasto-promo',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'F3-N4EUXYh4',
    videoUrl: 'https://www.youtube.com/shorts/F3-N4EUXYh4',
    thumbnailUrl: ytThumb('F3-N4EUXYh4'),
    thumbnailSrcSet: ytSrcSet('F3-N4EUXYh4'),
    fallbackThumbnailUrl: ytFallbackThumb('F3-N4EUXYh4'),
    aspectRatio: '9:16',
    description: 'Promotional short cut for Buon Pasto ("Buon Pasto - promo").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-c-gg4mtNY90',
    title: 'Buon Pasto',
    slug: 'buon-pasto',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'c-gg4mtNY90',
    videoUrl: 'https://www.youtube.com/shorts/c-gg4mtNY90',
    thumbnailUrl: ytThumb('c-gg4mtNY90'),
    thumbnailSrcSet: ytSrcSet('c-gg4mtNY90'),
    fallbackThumbnailUrl: ytFallbackThumb('c-gg4mtNY90'),
    aspectRatio: '9:16',
    description: 'Buon Pasto promotional reel cut.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-2tTgx2p6zzY',
    title: 'Folding',
    slug: 'folding',
    category: 'PROMO',
    platform: 'youtube',
    videoId: '2tTgx2p6zzY',
    videoUrl: 'https://www.youtube.com/shorts/2tTgx2p6zzY',
    thumbnailUrl: ytThumb('2tTgx2p6zzY'),
    thumbnailSrcSet: ytSrcSet('2tTgx2p6zzY'),
    fallbackThumbnailUrl: ytFallbackThumb('2tTgx2p6zzY'),
    aspectRatio: '9:16',
    description: 'Promotional cut titled "Folding" from Karim El Agamy’s YouTube archive.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-m6tTKZeNYlQ',
    title: 'Tevo Benz',
    slug: 'tevo-benz',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'm6tTKZeNYlQ',
    videoUrl: 'https://www.youtube.com/shorts/m6tTKZeNYlQ',
    thumbnailUrl: ytThumb('m6tTKZeNYlQ'),
    thumbnailSrcSet: ytSrcSet('m6tTKZeNYlQ'),
    fallbackThumbnailUrl: ytFallbackThumb('m6tTKZeNYlQ'),
    aspectRatio: '9:16',
    description: 'Promotional automotive cut for Tevo ("Tevo - Benz").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> Magic Cell =================
  {
    id: 'yt-Ikg3lKQjRt0',
    title: 'BTS Magic Cell',
    slug: 'bts-magic-cell',
    category: 'REELS',
    parentGroup: 'Magic Cell',
    platform: 'youtube',
    videoId: 'Ikg3lKQjRt0',
    videoUrl: 'https://www.youtube.com/shorts/Ikg3lKQjRt0',
    thumbnailUrl: ytThumb('Ikg3lKQjRt0'),
    thumbnailSrcSet: ytSrcSet('Ikg3lKQjRt0'),
    fallbackThumbnailUrl: ytFallbackThumb('Ikg3lKQjRt0'),
    aspectRatio: '9:16',
    description: 'Vertical short for Magic Cell ("BTS Magic Cell").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> Interviews =================
  {
    id: 'yt-FZY5HurHcvc',
    title: 'Veneers — Interview',
    slug: 'veneers-interview',
    category: 'REELS',
    parentGroup: 'Interviews',
    platform: 'youtube',
    videoId: 'FZY5HurHcvc',
    videoUrl: 'https://www.youtube.com/shorts/FZY5HurHcvc',
    thumbnailUrl: ytThumb('FZY5HurHcvc'),
    thumbnailSrcSet: ytSrcSet('FZY5HurHcvc'),
    fallbackThumbnailUrl: ytFallbackThumb('FZY5HurHcvc'),
    aspectRatio: '9:16',
    description: 'Vertical interview reel ("Veneers - Interview #reels").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-bVZP4rLpvhQ',
    title: 'FireFit — Interview',
    slug: 'firefit-interview',
    category: 'REELS',
    parentGroup: 'Interviews',
    platform: 'youtube',
    videoId: 'bVZP4rLpvhQ',
    videoUrl: 'https://www.youtube.com/shorts/bVZP4rLpvhQ',
    thumbnailUrl: ytThumb('bVZP4rLpvhQ'),
    thumbnailSrcSet: ytSrcSet('bVZP4rLpvhQ'),
    fallbackThumbnailUrl: ytFallbackThumb('bVZP4rLpvhQ'),
    aspectRatio: '9:16',
    description: 'Vertical interview reel for FireFit ("FireFit - Interview").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  {
    id: 'vimeo-1057581612',
    title: 'Infinix Campaign 3',
    slug: 'infinix-campaign-3',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'vimeo',
    videoId: '1057581612',
    videoUrl: 'https://vimeo.com/1057581612',
    thumbnailUrl: vimeoThumb(
      '1983561646-3b0e433748e1097cbfa39709de134affff1d751e6ea1345ea0b463ff00615ee3'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1983561646-3b0e433748e1097cbfa39709de134affff1d751e6ea1345ea0b463ff00615ee3'
    ),
    aspectRatio: '16:9',
    client: 'Infinix',
    duration: '00:37',
    uploadDate: '2025',
    description:
      'Infinix Campaign 3 published under Karim El Agamy’s Vimeo portfolio.',
    credits: [{ role: 'Published Profile', name: 'Karim El Agamy (Vimeo)' }],
    provisionalCategoryNote: 'Provisional category: Commercial (pending final credit verification)',
    verificationStatus: 'verified',
    isPublished: true,
  },

  {
    id: 'vimeo-1048288851',
    title: "Infinix Compaign 2",
    slug: 'infinix-compaign-2',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'vimeo',
    videoId: '1048288851',
    videoUrl: 'https://vimeo.com/1048288851',
    thumbnailUrl: vimeoThumb(
      '1972413779-e04fe9b8d8019f8091603b085ed72bf5971108c4aab157752b191fc869a54b4d'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1972413779-e04fe9b8d8019f8091603b085ed72bf5971108c4aab157752b191fc869a54b4d'
    ),
    aspectRatio: '16:9',
    duration: '00:31',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  {
    id: 'vimeo-1048286816',
    title: "Infinix Compaign 1",
    slug: 'infinix-compaign-1',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'vimeo',
    videoId: '1048286816',
    videoUrl: 'https://vimeo.com/1048286816',
    thumbnailUrl: vimeoThumb(
      '1972411668-b2a6bf8567f78423cec27e3701844596969130807f89a6f96db7d50ba88289d9'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1972411668-b2a6bf8567f78423cec27e3701844596969130807f89a6f96db7d50ba88289d9'
    ),
    aspectRatio: '16:9',
    duration: '00:48',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-968775627',
    title: 'Vim',
    slug: 'vim',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '968775627',
    videoUrl: 'https://vimeo.com/968775627',
    thumbnailUrl: vimeoThumb(
      '1882036936-05fb14844ef5093b3448a2c2be4988cc04a3d6346479008104dbd092c91eb852'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1882036936-05fb14844ef5093b3448a2c2be4988cc04a3d6346479008104dbd092c91eb852'
    ),
    aspectRatio: '16:9',
    client: 'VIM Hair Clinic',
    agency: 'Servix',
    editor: 'Karim El Agamy',
    duration: '00:51',
    uploadDate: '2024',
    description: 'VIM Hair Clinic commercial, produced with Servix and edited by Karim El Agamy.',
    credits: [
      { role: 'Client', name: 'VIM Hair Clinic' },
      { role: 'Agency', name: 'Servix' },
      { role: 'Editor', name: 'Karim El Agamy' },
    ],
    verificationStatus: 'verified',
    isPublished: true,
  },
  // ================= REELS -> Infinix =================
  {
    id: 'yt-4XK197Sm8q8',
    title: 'Airpods — Infinix',
    slug: 'airpods-infinix',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'youtube',
    videoId: '4XK197Sm8q8',
    videoUrl: 'https://www.youtube.com/watch?v=4XK197Sm8q8',
    thumbnailUrl: ytThumb('4XK197Sm8q8'),
    thumbnailSrcSet: ytSrcSet('4XK197Sm8q8'),
    fallbackThumbnailUrl: ytFallbackThumb('4XK197Sm8q8'),
    aspectRatio: '16:9',
    description: 'Product video edit for Infinix Airpods.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-4eUWTiPXgso',
    title: 'Airpods 2 — Infinix',
    slug: 'airpods-2-infinix',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'youtube',
    videoId: '4eUWTiPXgso',
    videoUrl: 'https://www.youtube.com/watch?v=4eUWTiPXgso',
    thumbnailUrl: ytThumb('4eUWTiPXgso'),
    thumbnailSrcSet: ytSrcSet('4eUWTiPXgso'),
    fallbackThumbnailUrl: ytFallbackThumb('4eUWTiPXgso'),
    aspectRatio: '16:9',
    description: 'Second Infinix Airpods campaign edit.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-fZy20B6sBrQ',
    title: 'Airpods 3 — Infinix',
    slug: 'airpods-3-infinix',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'youtube',
    videoId: 'fZy20B6sBrQ',
    videoUrl: 'https://www.youtube.com/shorts/fZy20B6sBrQ',
    thumbnailUrl: ytThumb('fZy20B6sBrQ'),
    thumbnailSrcSet: ytSrcSet('fZy20B6sBrQ'),
    fallbackThumbnailUrl: ytFallbackThumb('fZy20B6sBrQ'),
    aspectRatio: '9:16',
    description: 'Vertical Infinix Airpods reel ("Airbods 3 - Infinix").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-2NgCdJ-rCKE',
    title: 'Smart Watch — Infinix',
    slug: 'smart-watch-infinix',
    category: 'REELS',
    parentGroup: 'Infinix',
    platform: 'youtube',
    videoId: '2NgCdJ-rCKE',
    videoUrl: 'https://www.youtube.com/watch?v=2NgCdJ-rCKE',
    thumbnailUrl: ytThumb('2NgCdJ-rCKE'),
    thumbnailSrcSet: ytSrcSet('2NgCdJ-rCKE'),
    fallbackThumbnailUrl: ytFallbackThumb('2NgCdJ-rCKE'),
    aspectRatio: '16:9',
    description: 'Infinix Smart Watch product edit.',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> The Devil Palace =================
  {
    id: 'yt-1OjD3eqZZR8',
    title: 'Najia — The Devil Palace',
    slug: 'najia-the-devil-palace',
    category: 'REELS',
    parentGroup: 'The Devil Palace',
    platform: 'youtube',
    videoId: '1OjD3eqZZR8',
    videoUrl: 'https://www.youtube.com/shorts/1OjD3eqZZR8',
    thumbnailUrl: ytThumb('1OjD3eqZZR8'),
    thumbnailSrcSet: ytSrcSet('1OjD3eqZZR8'),
    fallbackThumbnailUrl: ytFallbackThumb('1OjD3eqZZR8'),
    aspectRatio: '9:16',
    description: 'Vertical reel for The Devil Palace ("Najia - The Devil Palace").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-qT6thQz-r2w',
    title: 'Siccin — The Devil Palace',
    slug: 'siccin-the-devil-palace',
    category: 'REELS',
    parentGroup: 'The Devil Palace',
    platform: 'youtube',
    videoId: 'qT6thQz-r2w',
    videoUrl: 'https://www.youtube.com/shorts/qT6thQz-r2w',
    thumbnailUrl: ytThumb('qT6thQz-r2w'),
    thumbnailSrcSet: ytSrcSet('qT6thQz-r2w'),
    fallbackThumbnailUrl: ytFallbackThumb('qT6thQz-r2w'),
    aspectRatio: '9:16',
    description: 'Vertical reel for The Devil Palace ("Siccin - The Devil Palace").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-5x9_FUmzFCQ',
    title: 'Halloween — The Devil Palace',
    slug: 'halloween-the-devil-palace',
    category: 'REELS',
    parentGroup: 'The Devil Palace',
    platform: 'youtube',
    videoId: '5x9_FUmzFCQ',
    videoUrl: 'https://www.youtube.com/shorts/5x9_FUmzFCQ',
    thumbnailUrl: ytThumb('5x9_FUmzFCQ'),
    thumbnailSrcSet: ytSrcSet('5x9_FUmzFCQ'),
    fallbackThumbnailUrl: ytFallbackThumb('5x9_FUmzFCQ'),
    aspectRatio: '9:16',
    description: 'Vertical reel for The Devil Palace ("Halloween - The Devil Palace").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-gGnCr12zMbE',
    title: 'David — The Devil Palace',
    slug: 'david-the-devil-palace',
    category: 'REELS',
    parentGroup: 'The Devil Palace',
    platform: 'youtube',
    videoId: 'gGnCr12zMbE',
    videoUrl: 'https://www.youtube.com/shorts/gGnCr12zMbE',
    thumbnailUrl: ytThumb('gGnCr12zMbE'),
    thumbnailSrcSet: ytSrcSet('gGnCr12zMbE'),
    fallbackThumbnailUrl: ytFallbackThumb('gGnCr12zMbE'),
    aspectRatio: '9:16',
    description: 'Vertical reel for The Devil Palace ("David - The Devil Palace").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> Food -> Salah w Abdelfattah =================
  {
    id: 'yt-zZoTw5HjBRU',
    title: 'Burger — Salah w Abdelfattah',
    slug: 'burger-salah-w-abdelfattah',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Salah w Abdelfattah',
    platform: 'youtube',
    videoId: 'zZoTw5HjBRU',
    videoUrl: 'https://www.youtube.com/watch?v=zZoTw5HjBRU',
    thumbnailUrl: ytThumb('zZoTw5HjBRU'),
    thumbnailSrcSet: ytSrcSet('zZoTw5HjBRU'),
    fallbackThumbnailUrl: ytFallbackThumb('zZoTw5HjBRU'),
    aspectRatio: '16:9',
    originalFilename: 'Burger.mp4',
    description: 'Food campaign cut for Salah w Abdelfattah ("Burger Salah w Abdelfattah").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt--fiwd0qsZRw',
    title: 'Basterma — Salah w Abdelfattah',
    slug: 'basterma-salah-w-abdelfattah',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Salah w Abdelfattah',
    platform: 'youtube',
    videoId: '-fiwd0qsZRw',
    videoUrl: 'https://www.youtube.com/watch?v=-fiwd0qsZRw',
    thumbnailUrl: ytThumb('-fiwd0qsZRw'),
    thumbnailSrcSet: ytSrcSet('-fiwd0qsZRw'),
    fallbackThumbnailUrl: ytFallbackThumb('-fiwd0qsZRw'),
    aspectRatio: '16:9',
    description: 'Food campaign edit for Salah w Abdelfattah ("Basterma - Salah w abdelfattah").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-p31BwnhApfM',
    title: 'Lanshon — Salah w Abdelfattah',
    slug: 'lanshon-salah-w-abdelfattah',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Salah w Abdelfattah',
    platform: 'youtube',
    videoId: 'p31BwnhApfM',
    videoUrl: 'https://www.youtube.com/watch?v=p31BwnhApfM',
    thumbnailUrl: ytThumb('p31BwnhApfM'),
    thumbnailSrcSet: ytSrcSet('p31BwnhApfM'),
    fallbackThumbnailUrl: ytFallbackThumb('p31BwnhApfM'),
    aspectRatio: '16:9',
    description: 'Food campaign edit for Salah w Abdelfattah ("lanshon Salah w Abdelfattah").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> Food -> Dayem =================
  {
    id: 'yt-K3yD-mNygrE',
    title: 'Baneh — Dayem',
    slug: 'baneh-dayem',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Dayem',
    platform: 'youtube',
    videoId: 'K3yD-mNygrE',
    videoUrl: 'https://www.youtube.com/watch?v=K3yD-mNygrE',
    thumbnailUrl: ytThumb('K3yD-mNygrE'),
    thumbnailSrcSet: ytSrcSet('K3yD-mNygrE'),
    fallbackThumbnailUrl: ytFallbackThumb('K3yD-mNygrE'),
    aspectRatio: '16:9',
    description: 'Food edit for Dayem ("Baneh Dayem").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-TMmKukuLalA',
    title: 'Pepperoni — Dayem',
    slug: 'pepperoni-dayem',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Dayem',
    platform: 'youtube',
    videoId: 'TMmKukuLalA',
    videoUrl: 'https://www.youtube.com/watch?v=TMmKukuLalA',
    thumbnailUrl: ytThumb('TMmKukuLalA'),
    thumbnailSrcSet: ytSrcSet('TMmKukuLalA'),
    fallbackThumbnailUrl: ytFallbackThumb('TMmKukuLalA'),
    aspectRatio: '16:9',
    description: 'Food edit for Dayem ("Pepperoni Dayem").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> Food -> سونستا (Sonesta) =================
  {
    id: 'yt-RMkJO93bmhU',
    title: 'Sonesta — Promo',
    slug: 'sonesta-promo',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'سونستا',
    platform: 'youtube',
    videoId: 'RMkJO93bmhU',
    videoUrl: 'https://www.youtube.com/shorts/RMkJO93bmhU',
    thumbnailUrl: ytThumb('RMkJO93bmhU'),
    thumbnailSrcSet: ytSrcSet('RMkJO93bmhU'),
    fallbackThumbnailUrl: ytFallbackThumb('RMkJO93bmhU'),
    aspectRatio: '9:16',
    description: 'Vertical food reel for Sonesta ("Sonesta - promo").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-aC2o-2nSBCs',
    title: 'Sonesta — Feteer',
    slug: 'sonesta-feteer',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'سونستا',
    platform: 'youtube',
    videoId: 'aC2o-2nSBCs',
    videoUrl: 'https://www.youtube.com/shorts/aC2o-2nSBCs',
    thumbnailUrl: ytFallbackThumb('aC2o-2nSBCs'),
    aspectRatio: '9:16',
    description: 'Vertical food reel for Sonesta ("Sonesta - Feteer").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },

  // ================= REELS -> Food (Direct) =================
  {
    id: 'yt-i6UJOWThZdk',
    title: 'Yalla Kumpir — Breadfast',
    slug: 'yalla-kumpir-breadfast',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Yala Kumpire',
    platform: 'youtube',
    videoId: 'i6UJOWThZdk',
    videoUrl: 'https://www.youtube.com/shorts/i6UJOWThZdk',
    thumbnailUrl: ytThumb('i6UJOWThZdk'),
    thumbnailSrcSet: ytSrcSet('i6UJOWThZdk'),
    fallbackThumbnailUrl: ytFallbackThumb('i6UJOWThZdk'),
    aspectRatio: '9:16',
    description: 'Vertical food reel for Yalla Kumpir ("Yalla Kumpir - breadfast").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-hUGDkmpW0Pc',
    title: 'Yalla Kumpir — Breadfast 2',
    slug: 'yalla-kumpir-breadfast-2',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Yala Kumpire',
    platform: 'youtube',
    videoId: 'hUGDkmpW0Pc',
    videoUrl: 'https://www.youtube.com/shorts/hUGDkmpW0Pc',
    thumbnailUrl: ytThumb('hUGDkmpW0Pc'),
    thumbnailSrcSet: ytSrcSet('hUGDkmpW0Pc'),
    fallbackThumbnailUrl: ytFallbackThumb('hUGDkmpW0Pc'),
    aspectRatio: '9:16',
    description: 'Vertical food reel for Yalla Kumpir ("Yalla Kumpir - breadfast 2").',
    credits: [{ role: 'Channel Source', name: 'Karim Elagamy (@WUNDERBARKIMOoO)' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-916338587',
    title: "Markiz 1/2",
    slug: 'markiz-1-2',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '916338587',
    videoUrl: 'https://vimeo.com/916338587',
    thumbnailUrl: vimeoThumb(
      '1803978712-5911c0983d5d3d301cc0a62942f2ff4842295849666c19ea41b1fdf928fc5030'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1803978712-5911c0983d5d3d301cc0a62942f2ff4842295849666c19ea41b1fdf928fc5030'
    ),
    aspectRatio: '16:9',
    duration: '00:46',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-837635184',
    title: "Erego",
    slug: 'erego',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '837635184',
    videoUrl: 'https://vimeo.com/837635184',
    thumbnailUrl: vimeoThumb(
      '1686209811-856576c8ea531122277ffb65636fd8c138ae0f81b9b248432c08a0b070195636'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1686209811-856576c8ea531122277ffb65636fd8c138ae0f81b9b248432c08a0b070195636'
    ),
    aspectRatio: '16:9',
    duration: '01:16',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-837635571',
    title: "Alma Clinic",
    slug: 'alma-clinic',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '837635571',
    videoUrl: 'https://vimeo.com/837635571',
    thumbnailUrl: vimeoThumb(
      '1686210845-0d11b30dd09f924e425b4ba3226191d589d13a059b04fb2f1fa5cf1095bd938f'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1686210845-0d11b30dd09f924e425b4ba3226191d589d13a059b04fb2f1fa5cf1095bd938f'
    ),
    aspectRatio: '16:9',
    duration: '01:25',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-845949445',
    title: "Making of Alma Clinic",
    slug: 'making-of-alma-clinic',
    category: 'BTS',
    platform: 'vimeo',
    videoId: '845949445',
    videoUrl: 'https://vimeo.com/845949445',
    thumbnailUrl: vimeoThumb(
      '1698705046-b8dfa6eedcedca454962acc3b8ce36cff2f6d73ca81d0e7319ffc8837af0dd98'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1698705046-b8dfa6eedcedca454962acc3b8ce36cff2f6d73ca81d0e7319ffc8837af0dd98'
    ),
    aspectRatio: '16:9',
    duration: '00:31',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-791458911',
    title: "Cook Block",
    slug: 'cook-block',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '791458911',
    videoUrl: 'https://vimeo.com/791458911',
    thumbnailUrl: vimeoThumb(
      '1592645404-2dddd61c7de68b4c0e679a60a971463ef4096e8695c3ddd43dfef6b499332061'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1592645404-2dddd61c7de68b4c0e679a60a971463ef4096e8695c3ddd43dfef6b499332061'
    ),
    aspectRatio: '16:9',
    duration: '00:56',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-785036031',
    title: "Chicken Maze",
    slug: 'chicken-maze',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '785036031',
    videoUrl: 'https://vimeo.com/785036031',
    thumbnailUrl: vimeoThumb(
      '1577261779-99ae25aa7ef0677b371a4efd2981a6aafafd8bf1d2819431c4fd945ccdd05c31'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1577261779-99ae25aa7ef0677b371a4efd2981a6aafafd8bf1d2819431c4fd945ccdd05c31'
    ),
    aspectRatio: '16:9',
    duration: '01:00',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-762067863',
    title: "Bungy Burger",
    slug: 'bungy-burger',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '762067863',
    videoUrl: 'https://vimeo.com/762067863',
    thumbnailUrl: vimeoThumb(
      '1530448775-d038ea0870ecebaed31eaaf91130fe9ada762c82b5b238cf337cff70ee05b05c'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1530448775-d038ea0870ecebaed31eaaf91130fe9ada762c82b5b238cf337cff70ee05b05c'
    ),
    aspectRatio: '16:9',
    duration: '00:52',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-732788535',
    title: "Diva",
    slug: 'diva',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '732788535',
    videoUrl: 'https://vimeo.com/732788535',
    thumbnailUrl: vimeoThumb(
      '1474664042-d57f438d23bcee31e43d065ea8f94f22d433190956e2850c87e1b2f146a146f6'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1474664042-d57f438d23bcee31e43d065ea8f94f22d433190956e2850c87e1b2f146a146f6'
    ),
    aspectRatio: '16:9',
    duration: '01:19',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-720329600',
    title: "Go Fiber",
    slug: 'go-fiber',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '720329600',
    videoUrl: 'https://vimeo.com/720329600',
    thumbnailUrl: vimeoThumb(
      '1450993387-7cc309c37e56b36cc2d35e38f054efc0dcfa3250ef066c886c62a80d1a149917'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1450993387-7cc309c37e56b36cc2d35e38f054efc0dcfa3250ef066c886c62a80d1a149917'
    ),
    aspectRatio: '16:9',
    duration: '00:49',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-720332738',
    title: "Resala Adv",
    slug: 'resala-adv',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '720332738',
    videoUrl: 'https://vimeo.com/720332738',
    thumbnailUrl: vimeoThumb(
      '1451000742-e9198cae9ffed869515030592ae64f8f15cd6fb34e21050471eb5a87675a8327'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1451000742-e9198cae9ffed869515030592ae64f8f15cd6fb34e21050471eb5a87675a8327'
    ),
    aspectRatio: '16:9',
    duration: '01:41',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-845952390',
    title: "Showreel 2023",
    slug: 'showreel-2023',
    category: 'PROMO',
    platform: 'vimeo',
    videoId: '845952390',
    videoUrl: 'https://vimeo.com/845952390',
    thumbnailUrl: vimeoThumb(
      '1698710011-987a5dd3c3e62220a357f9181bba184c96361e6a7e187f902b8f1e636c425a15'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1698710011-987a5dd3c3e62220a357f9181bba184c96361e6a7e187f902b8f1e636c425a15'
    ),
    aspectRatio: '16:9',
    duration: '01:13',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-997379464',
    title: "Simple Showreel 2024",
    slug: 'simple-showreel-2024',
    category: 'PROMO',
    platform: 'vimeo',
    videoId: '997379464',
    videoUrl: 'https://vimeo.com/997379464',
    thumbnailUrl: vimeoThumb(
      '1913515512-48e4364a05b6a24f5b4b1c3a3a14590242098db9c04f42ef463ece5a53b4b8f3'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1913515512-48e4364a05b6a24f5b4b1c3a3a14590242098db9c04f42ef463ece5a53b4b8f3'
    ),
    aspectRatio: '16:9',
    duration: '00:22',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-720328246',
    title: "Showreel Servix 2022",
    slug: 'showreel-servix-2022',
    category: 'PROMO',
    platform: 'vimeo',
    videoId: '720328246',
    videoUrl: 'https://vimeo.com/720328246',
    thumbnailUrl: vimeoThumb(
      '1450991543-135052ab045d8fa3a8591c6ab957523a7ea58746e6d5828528453093c3ccdcdd'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1450991543-135052ab045d8fa3a8591c6ab957523a7ea58746e6d5828528453093c3ccdcdd'
    ),
    aspectRatio: '16:9',
    duration: '00:28',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-824363707',
    title: "برنامج ازاي 2023",
    slug: '2023',
    category: 'PROMO',
    platform: 'vimeo',
    videoId: '824363707',
    videoUrl: 'https://vimeo.com/824363707',
    thumbnailUrl: vimeoThumb(
      '1666187989-5e00b9db42819da8d92a7afcd6d5bc2d5e38eead462401b3fdd694988c852992'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1666187989-5e00b9db42819da8d92a7afcd6d5bc2d5e38eead462401b3fdd694988c852992'
    ),
    aspectRatio: '16:9',
    duration: '00:21',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'vimeo-807105918',
    title: "برومو برنامج ازاي",
    slug: 'project',
    category: 'COMMERCIAL',
    platform: 'vimeo',
    videoId: '807105918',
    videoUrl: 'https://vimeo.com/807105918',
    thumbnailUrl: vimeoThumb(
      '1629913268-918ca8e1e4504e8107883e1a1bac9a1ab883f1df1c03727afef9584021e50980'
    ),
    thumbnailSrcSet: vimeoSrcSet(
      '1629913268-918ca8e1e4504e8107883e1a1bac9a1ab883f1df1c03727afef9584021e50980'
    ),
    aspectRatio: '16:9',
    duration: '00:51',
    description:
      "From Karim El Agamy's Vimeo portfolio, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-LwjlLm5ZTlM',
    title: "Clip Zamalek",
    slug: 'clip-zamalek',
    category: 'COMMERCIAL',
    platform: 'youtube',
    videoId: 'LwjlLm5ZTlM',
    videoUrl: 'https://www.youtube.com/watch?v=LwjlLm5ZTlM',
    thumbnailUrl: ytThumb('LwjlLm5ZTlM'),
    thumbnailSrcSet: ytSrcSet('LwjlLm5ZTlM'),
    fallbackThumbnailUrl: ytFallbackThumb('LwjlLm5ZTlM'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-O6_D_NoUg1w',
    title: "Showreel",
    slug: 'showreel',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'O6_D_NoUg1w',
    videoUrl: 'https://www.youtube.com/watch?v=O6_D_NoUg1w',
    thumbnailUrl: ytThumb('O6_D_NoUg1w'),
    thumbnailSrcSet: ytSrcSet('O6_D_NoUg1w'),
    fallbackThumbnailUrl: ytFallbackThumb('O6_D_NoUg1w'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-Qg1n_GUe9cE',
    title: "Koshary Alzayeem",
    slug: 'koshary-alzayeem',
    category: 'REELS',
    parentGroup: 'Food',
    platform: 'youtube',
    videoId: 'Qg1n_GUe9cE',
    videoUrl: 'https://www.youtube.com/watch?v=Qg1n_GUe9cE',
    thumbnailUrl: ytThumb('Qg1n_GUe9cE'),
    thumbnailSrcSet: ytSrcSet('Qg1n_GUe9cE'),
    fallbackThumbnailUrl: ytFallbackThumb('Qg1n_GUe9cE'),
    aspectRatio: '9:16',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-vqagMW3GrMo',
    title: "Saraya Abden",
    slug: 'saraya-abden',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'vqagMW3GrMo',
    videoUrl: 'https://www.youtube.com/watch?v=vqagMW3GrMo',
    thumbnailUrl: ytThumb('vqagMW3GrMo'),
    thumbnailSrcSet: ytSrcSet('vqagMW3GrMo'),
    fallbackThumbnailUrl: ytFallbackThumb('vqagMW3GrMo'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-THV6YVteTnk',
    title: "Atori Travel",
    slug: 'atori-travel',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'THV6YVteTnk',
    videoUrl: 'https://www.youtube.com/watch?v=THV6YVteTnk',
    thumbnailUrl: ytThumb('THV6YVteTnk'),
    thumbnailSrcSet: ytSrcSet('THV6YVteTnk'),
    fallbackThumbnailUrl: ytFallbackThumb('THV6YVteTnk'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-qPOIZAEwfq4',
    title: "Environas",
    slug: 'environas',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'qPOIZAEwfq4',
    videoUrl: 'https://www.youtube.com/watch?v=qPOIZAEwfq4',
    thumbnailUrl: ytThumb('qPOIZAEwfq4'),
    thumbnailSrcSet: ytSrcSet('qPOIZAEwfq4'),
    fallbackThumbnailUrl: ytFallbackThumb('qPOIZAEwfq4'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-7wzqAxDTnMI',
    title: "مسلمين اكاديمي 2",
    slug: '2',
    category: 'PROMO',
    platform: 'youtube',
    videoId: '7wzqAxDTnMI',
    videoUrl: 'https://www.youtube.com/watch?v=7wzqAxDTnMI',
    thumbnailUrl: ytThumb('7wzqAxDTnMI'),
    thumbnailSrcSet: ytSrcSet('7wzqAxDTnMI'),
    fallbackThumbnailUrl: ytFallbackThumb('7wzqAxDTnMI'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-M33uT7dIG9A',
    title: "ShowReel — Edit",
    slug: 'showreel-edit',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'M33uT7dIG9A',
    videoUrl: 'https://www.youtube.com/watch?v=M33uT7dIG9A',
    thumbnailUrl: ytThumb('M33uT7dIG9A'),
    thumbnailSrcSet: ytSrcSet('M33uT7dIG9A'),
    fallbackThumbnailUrl: ytFallbackThumb('M33uT7dIG9A'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-2esFBFxhqOI',
    title: "المصرية للاستثمار الزراعي",
    slug: 'project',
    category: 'PROMO',
    platform: 'youtube',
    videoId: '2esFBFxhqOI',
    videoUrl: 'https://www.youtube.com/watch?v=2esFBFxhqOI',
    thumbnailUrl: ytThumb('2esFBFxhqOI'),
    thumbnailSrcSet: ytSrcSet('2esFBFxhqOI'),
    fallbackThumbnailUrl: ytFallbackThumb('2esFBFxhqOI'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-R50sSO-tN0Y',
    title: "Film Omnia",
    slug: 'film-omnia',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'R50sSO-tN0Y',
    videoUrl: 'https://www.youtube.com/watch?v=R50sSO-tN0Y',
    thumbnailUrl: ytThumb('R50sSO-tN0Y'),
    thumbnailSrcSet: ytSrcSet('R50sSO-tN0Y'),
    fallbackThumbnailUrl: ytFallbackThumb('R50sSO-tN0Y'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-YEjHi_VQdYA',
    title: "Resala — Advert",
    slug: 'resala-advert',
    category: 'PROMO',
    platform: 'youtube',
    videoId: 'YEjHi_VQdYA',
    videoUrl: 'https://www.youtube.com/watch?v=YEjHi_VQdYA',
    thumbnailUrl: ytThumb('YEjHi_VQdYA'),
    thumbnailSrcSet: ytSrcSet('YEjHi_VQdYA'),
    fallbackThumbnailUrl: ytFallbackThumb('YEjHi_VQdYA'),
    aspectRatio: '16:9',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-DlcSpZFj82g',
    title: "Event 2 — Promo",
    slug: 'event-2-promo',
    category: 'REELS',
    platform: 'youtube',
    videoId: 'DlcSpZFj82g',
    videoUrl: 'https://www.youtube.com/watch?v=DlcSpZFj82g',
    thumbnailUrl: ytThumb('DlcSpZFj82g'),
    thumbnailSrcSet: ytSrcSet('DlcSpZFj82g'),
    fallbackThumbnailUrl: ytFallbackThumb('DlcSpZFj82g'),
    aspectRatio: '9:16',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-XoxOegxGWOk',
    title: "Event — Promo",
    slug: 'event-promo',
    category: 'REELS',
    platform: 'youtube',
    videoId: 'XoxOegxGWOk',
    videoUrl: 'https://www.youtube.com/watch?v=XoxOegxGWOk',
    thumbnailUrl: ytThumb('XoxOegxGWOk'),
    thumbnailSrcSet: ytSrcSet('XoxOegxGWOk'),
    fallbackThumbnailUrl: ytFallbackThumb('XoxOegxGWOk'),
    aspectRatio: '9:16',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-Og6zedp91OM',
    title: "Melto",
    slug: 'melto',
    category: 'REELS',
    parentGroup: 'Food',
    platform: 'youtube',
    videoId: 'Og6zedp91OM',
    videoUrl: 'https://www.youtube.com/watch?v=Og6zedp91OM',
    thumbnailUrl: ytThumb('Og6zedp91OM'),
    thumbnailSrcSet: ytSrcSet('Og6zedp91OM'),
    fallbackThumbnailUrl: ytFallbackThumb('Og6zedp91OM'),
    aspectRatio: '9:16',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-KXA_vrtCCtE',
    title: "المشرق للسياحة",
    slug: 'project',
    category: 'REELS',
    platform: 'youtube',
    videoId: 'KXA_vrtCCtE',
    videoUrl: 'https://www.youtube.com/watch?v=KXA_vrtCCtE',
    thumbnailUrl: ytThumb('KXA_vrtCCtE'),
    thumbnailSrcSet: ytSrcSet('KXA_vrtCCtE'),
    fallbackThumbnailUrl: ytFallbackThumb('KXA_vrtCCtE'),
    aspectRatio: '9:16',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
  {
    id: 'yt-pJGrHFAYB5A',
    title: "IG",
    slug: 'ig',
    category: 'REELS',
    platform: 'youtube',
    videoId: 'pJGrHFAYB5A',
    videoUrl: 'https://www.youtube.com/watch?v=pJGrHFAYB5A',
    thumbnailUrl: ytThumb('pJGrHFAYB5A'),
    thumbnailSrcSet: ytSrcSet('pJGrHFAYB5A'),
    fallbackThumbnailUrl: ytFallbackThumb('pJGrHFAYB5A'),
    aspectRatio: '9:16',
    description:
      "From Karim El Agamy's YouTube channel, edited by Karim El Agamy.",
    credits: [{ role: 'Editor', name: 'Karim El Agamy' }],
    verificationStatus: 'verified',
    isPublished: true,
  },
];

// Unpublished inventory for projects identified in screenshots awaiting exact video URLs
export const unpublishedManifest: UnpublishedProjectRecord[] = [
  {
    id: 'unpub-showreel-2023',
    title: 'Showreel 2023',
    originalFilename: '2023.mp4',
    category: 'SHOWREEL',
    verificationStatus: 'awaiting_url',
    notes: 'Showreel 2023 file identified in archive; awaiting direct verified video URL.',
  },
  {
    id: 'unpub-bts-resala',
    title: 'Resala — BTS',
    originalFilename: 'Resala',
    category: 'BTS',
    verificationStatus: 'awaiting_url',
    notes:
      'Resala BTS file identified; YouTube contains an advertisement ("اعلان جمعية الرسالة") rather than a BTS cut.',
  },
  ...[
    'HDF Amr Helmy',
    'Forma Dimora',
    'Ezzay',
    'Wannas',
    'Anti Aging Serum',
    'Tevo Film',
    'Tevo BMW',
    'Sharm Clinic',
    'Momken',
    'Hyalgen',
    'Yala Kumpir',
  ].map((name) => ({
    id: `unpub-promo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title: name,
    category: 'PROMO' as WorkCategory,
    verificationStatus: 'awaiting_url' as VerificationStatus,
  })),
  {
    id: 'unpub-clinic-sharm',
    title: 'Sharm',
    originalFilename: 'Sharm.mp4',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-clinic-newcleopatra',
    title: 'NewCleopatra',
    originalFilename: 'NewCleopatra.mp4',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-clinic-arabic-1',
    title: 'Clinic Variant 01 (Arabic Filename)',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-clinic-arabic-2',
    title: 'Clinic Variant 02 (Arabic Filename)',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-clinic-elragaaa',
    title: 'ELRAGAAA',
    originalFilename: 'ELRAGAAA.mp4',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-clinic-she',
    title: 'She',
    originalFilename: 'She.mp4',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-clinic-sharm2',
    title: 'Sharm 2',
    originalFilename: 'Sharm2.mp4',
    category: 'REELS',
    parentGroup: 'Clinic',
    verificationStatus: 'awaiting_url',
  },
  ...[
    'Storefront',
    'Dairy products',
    'Cheese',
    'Butter',
    'Honey',
    'Olive-related products',
    'Product and staff footage',
  ].map((topic, idx) => ({
    id: `unpub-sihatuk-${idx + 1}`,
    title: `Sihatuk Falaahi — ${topic}`,
    category: 'REELS' as WorkCategory,
    parentGroup: 'Food' as ReelsGroup,
    subcategory: 'Sihatuk Falaahi',
    verificationStatus: 'awaiting_url' as VerificationStatus,
  })),
  ...[1, 2, 3].map((n) => ({
    id: `unpub-roody-${n}`,
    title: `Roody — Arabic Filename 0${n}`,
    category: 'REELS' as WorkCategory,
    parentGroup: 'Food' as ReelsGroup,
    subcategory: 'Roody',
    verificationStatus: 'awaiting_url' as VerificationStatus,
  })),
  {
    id: 'unpub-salah-launch-voice',
    title: 'Salah w Abdelfattah — Launch (Voice)',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Salah w Abdelfattah',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-salah-arabic-files',
    title: 'Salah w Abdelfattah — Additional Arabic-Named Cuts',
    category: 'REELS',
    parentGroup: 'Food',
    subcategory: 'Salah w Abdelfattah',
    verificationStatus: 'awaiting_url',
  },
  ...['Pizza', 'Croissant', 'Pastry / baked goods'].map((item, idx) => ({
    id: `unpub-vetoria-${idx + 1}`,
    title: `Vetoria — ${item}`,
    category: 'REELS' as WorkCategory,
    parentGroup: 'Food' as ReelsGroup,
    subcategory: 'Vetoria',
    verificationStatus: 'awaiting_url' as VerificationStatus,
  })),
  ...[1, 2, 3, 4, 5].map((n) => ({
    id: `unpub-sonesta-v${n}`,
    title: `سونستا — V-${n}`,
    originalFilename: `V-${n}.mp4`,
    category: 'REELS' as WorkCategory,
    parentGroup: 'Food' as ReelsGroup,
    subcategory: 'سونستا',
    verificationStatus: 'awaiting_url' as VerificationStatus,
  })),
  {
    id: 'unpub-food-shantung',
    title: 'shantung',
    category: 'REELS',
    parentGroup: 'Food',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-food-dishes-samia',
    title: 'Dishes — صحن سامية',
    category: 'REELS',
    parentGroup: 'Food',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-food-cheers-samia',
    title: 'cheers — صحن سامية',
    category: 'REELS',
    parentGroup: 'Food',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-reels-stocks',
    title: 'Stocks Reels Folder',
    category: 'REELS',
    parentGroup: 'Stocks',
    verificationStatus: 'awaiting_url',
  },
  {
    id: 'unpub-reels-oraimo',
    title: 'Oraimo Reels Folder',
    category: 'REELS',
    parentGroup: 'Oraimo',
    verificationStatus: 'awaiting_url',
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 'servix',
    company: 'Servix Advertising Agency',
    role: 'Senior Video Editor',
    dates: '2020 – Present',
    location: 'Cairo, Egypt',
    responsibilities: [
      'Edited 200+ videos, including TV commercials, branded content, and medical advertisements.',
      'Collaborated with directors, directors of photography, and graphic designers to deliver high-end campaigns.',
      'Maintained consistent content quality while working under tight deadlines.',
      'Contributed to campaigns supporting brand visibility and audience engagement.',
    ],
  },
  {
    id: 'misr-al-balad',
    company: 'Misr Al Balad',
    role: 'Video Editor',
    dates: '2019 – 2020',
    location: 'Cairo, Egypt',
    responsibilities: [
      'Edited promos, reels, and broadcast materials with strong pacing and transitions.',
      'Delivered final outputs aligned with broadcast standards and client expectations.',
    ],
  },
  {
    id: 'educational-foundation',
    company: 'Educational Foundation',
    role: 'Video Editor',
    dates: '2017 – 2019',
    location: 'Cairo, Egypt',
    responsibilities: [
      'Edited 150+ educational videos covering science and mathematics.',
      'Collaborated with academic staff to enhance clarity and engagement.',
      'Supported content planning and visual storytelling for online learning.',
    ],
  },
];

export const skills = {
  editingCreative: [
    'Color Correction',
    'Pacing & Rhythm',
    'Motion Graphics',
    'Storytelling',
  ],
  professional: [
    'Time Management',
    'Problem Solving',
    'Team Collaboration',
    'Flexibility',
  ],
  software: [
    { name: 'Adobe Premiere Pro', code: 'Pr' },
    { name: 'Adobe After Effects', code: 'Ae' },
    { name: 'Adobe Photoshop', code: 'Ps' },
    { name: 'Adobe Audition', code: 'Au' },
    { name: 'DaVinci Resolve', code: 'DR' },
  ],
  languages: [
    { language: 'Arabic', proficiency: 'Native' },
    { language: 'English', proficiency: 'Good proficiency' },
  ] as LanguageItem[],
};

export const education: EducationRecord = {
  institution: 'Future Academy',
  faculty: 'Faculty of Management & Information Systems',
  academicResult: 'B (Good)',
  graduationProject: 'A (Very Good)',
};

export const btsItems: BtsItem[] = [
  {
    id: 'bts-editing-session',
    title: 'Active Timeline Assembly',
    category: 'Editing Room',
    caption:
      'Karim El Agamy working inside Adobe Premiere Pro on a multi-track commercial timeline.',
    image: assets.photos.doorBts,
    imageAlt: 'Karim El Agamy seated at his monitor cutting a timeline sequence',
    objectPosition: '50% 45%',
    aspect: 'wide',
  },
  {
    id: 'bts-dual-workstation',
    title: 'Dual-Monitor Post Workstation',
    category: 'Workstation',
    caption:
      'Dedicated timeline and picture-preview dual-display setup under calibrated studio lighting.',
    image: assets.photos.btsWorkstation,
    imageAlt: 'Overhead view of Karim El Agamy editing at his dual-monitor workstation',
    objectPosition: '50% 42%',
    aspect: 'portrait',
  },
  {
    id: 'bts-workspace-portrait',
    title: 'In the Suite',
    category: 'Studio Desk',
    caption: 'On-desk editorial review and client assembly session.',
    image: assets.photos.doorInfo,
    imageAlt: 'Karim El Agamy seated beside his editing monitor',
    objectPosition: '60% 28%',
    aspect: 'portrait',
  },
  {
    id: 'bts-frame-montage',
    title: 'Selected Frame Contact Sheet',
    category: 'Archive Frames',
    caption:
      'Visual contact sheet spanning commercial, broadcast, and branded production cuts.',
    image: assets.photos.doorWork,
    imageAlt: 'Contact sheet collage of frames from Karim El Agamy edited works',
    objectPosition: '50% 50%',
    aspect: 'wide',
  },
];

export const socialLinks = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: 'Phone',
    value: `${profile.phoneDisplay} (Egypt)`,
    href: profile.phoneHref,
  },
  {
    label: 'Location',
    value: profile.location,
    href: null,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/karim-elagamy1993',
    href: profile.social.linkedin,
  },
  {
    label: 'Vimeo',
    value: 'vimeo.com/karimelagamy93',
    href: profile.social.vimeo,
  },
  {
    label: 'YouTube',
    value: 'youtube.com/@WUNDERBARKIMOoO',
    href: profile.social.youtube,
  },
  {
    label: 'Google Drive Portfolio',
    value: 'Social Media & Selected Cuts Folder',
    href: profile.social.googleDrive,
  },
];

// Commercial page order (top to bottom). Listed videos come first, in this order.
export const commercialOrder: string[] = [
  '946600399',
  'LwjlLm5ZTlM',
  '956632307',
  '837635184',
  '916338587',
  '968775627',
  '837635571',
  '785036031',
  '791458911',
  '807105918',
  '732788535',
  '762067863',
  '720329600',
  '720332738',
];
