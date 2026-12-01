import { cva } from "class-variance-authority";

export type FactWidth = "role" | "client" | "short";

/** The role leads on phones. Let the year and status take their content width on larger screens. */
export const factCell = cva("min-w-0 border-border px-2.5 py-2 sm:px-4 sm:py-3", {
  variants: {
    width: {
      role: "col-span-full md:col-span-1",
      client: "col-span-full min-[24rem]:col-span-1 border-t md:border-l md:border-t-0",
      short: "border-l border-t md:border-t-0",
    },
  },
});

/** A tool or skill listed at the end of the project story: a chip, in the brand red. */
export const tagChip = cva("rounded-control bg-accent/[0.06] px-2.5 py-1 meta-mono text-accent");