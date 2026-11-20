import { cva } from "class-variance-authority";

export type FactWidth = "role" | "client" | "short";

/** One cell of the facts row under the study header. Role takes the spare
 *  width, Client a medium cell, Year and Status a fixed narrow one, so short
 *  values never sit in wide empty boxes. On phones Role and Client take full
 *  rows and Year and Status share one. */
export const factCell = cva("min-w-0 border-border px-5 py-3.5", {
  variants: {
    width: {
      role: "basis-full sm:basis-0 sm:grow",
      client: "basis-full border-t sm:basis-auto sm:w-60 sm:shrink-0 sm:border-t-0 sm:border-l",
      short: "basis-1/2 border-t border-l first-of-type:border-l-0 sm:basis-auto sm:w-28 sm:shrink-0 sm:border-t-0",
    },
  },
});

/** A tool or skill under the facts: red-tinted so the row reads at a glance. */
export const tagChip = cva("border border-accent/25 bg-accent/[0.06] px-2.5 py-1 meta-mono text-accent");
