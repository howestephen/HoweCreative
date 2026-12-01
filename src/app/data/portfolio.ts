import { caseStudies } from "./site-content.json";

export type PortfolioSection = {
  id: "context" | "problem" | "constraints" | "decisions" | "compromises" | "outcome" | "learning";
  title: string;
  body: string;
};

export type ProjectMediaItem = {
  /** "image" | "video" (local mp4 etc.) | "youtube" (full URL or bare ID) */
  type: "image" | "video" | "youtube";
  src: string;
  alt?: string;
  /** Optional poster frame for video type */
  poster?: string;
  /** WebVTT captions for a narrated video, next to the video in public/ */
  captions?: string;
};

export type PortfolioProject = {
  unlisted?: boolean;
  /** The few disciplines that identify a piece in the work index. */
  disciplines?: string[];
  /** Optional artwork composed for the Selected work grid. */
  cardImage?: string;
  /** Optional detail paired with the study's opening artwork. */
  coverDetail?: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  status: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  image: string;
  role: string;
  client: string;
  overlaySections: PortfolioSection[];
  /** Optional media gallery. Falls back to { type:"image", src: image } if omitted. */
  media?: ProjectMediaItem[];
  /** How the study page tells the story: its headline and, per chapter, the
   *  images placed beside the writing. Every src is one of `media`. */
  story?: StudyStory;
};

/** Images chosen for one chapter, shown in a row at their own shapes. */
export type StoryChapter = {
  images?: string[];
  /** One image set beside the chapter's last section (approach and result). */
  feature?: string;
  /** A line under the row of images. */
  caption?: string;
};

export type StudyStory = {
  /** The study's one-line idea, set large under the facts. */
  headline: string;
  /** The closing words of the headline to set in red, if any. */
  accent?: string;
  brief?: StoryChapter;
  approach?: StoryChapter;
  result?: StoryChapter;
};

export const portfolioProjects = caseStudies.projects as PortfolioProject[];
export const selectedProjects = portfolioProjects.filter((project) => !project.unlisted);
