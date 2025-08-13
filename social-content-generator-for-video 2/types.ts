
export interface Clip {
  start: string;
  end: string;
  headline: string;
  caption: string;
  broll_notes: string;
  on_screen_text: string;
}

export interface Thumb {
  concept: string;
  overlay_text: string;
  shot_list: string;
  pose: string;
  image_url?: string;
}

export interface Chapter {
  time: string;
  label: string;
}

export interface SeoDescription {
  seo: string;
  chapters: Chapter[];
}

export interface CaptionSet {
  instagram: string[];
  tiktok: string[];
  linkedin: string[];
}

export interface Newsletter {
  subject: string;
  blurb: string;
}

export interface SmartlinkCTA {
    label: string;
    url_placeholder: string;
}

export interface Smartlink {
    headline: string;
    guest_bio: string;
    ctas: SmartlinkCTA[];
}

export interface ContentPackage {
  titles: string[];
  hooks: string[];
  clips: Clip[];
  thumbs: Thumb[];
  description: SeoDescription;
  captions: CaptionSet;
  quotes: string[];
  newsletter: Newsletter;
  smartlink: Smartlink;
}