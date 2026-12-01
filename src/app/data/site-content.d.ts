declare module "*site-content.json?cv" {
  import type { cv as cvContent } from "@/app/data/site-content.json";

  export const cv: typeof cvContent;
}
