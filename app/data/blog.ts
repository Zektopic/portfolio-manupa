import type { ProjectArea } from "./projects";

// Blog home, as linked from the home page.
export const blogUrl = "https://zektopic.blogspot.com";

export type BlogPost = {
  title: string;
  url: string;
  /** e.g. "Mar 2026". Optional. */
  date?: string;
  /** One or two sentences shown on the card. Optional. */
  summary?: string;
  /** Which project area the post belongs to; drives the colour and the filter. */
  area?: ProjectArea;
  /** Exact project titles from projects.ts this post writes up. The post is linked on those cards too. */
  projects?: string[];
};

// Add posts here. Each entry shows up in the "Writing" section of /projects,
// and on the card of every project named in `projects`.
export const blogPosts: BlogPost[] = [];
