import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { redirects as redirectRules } from "./redirects";
import { CANONICAL_ORIGIN, isProductionDeployment } from "./lib/deployment";

const nextConfig: NextConfig = {
  // .mdx so blog posts can live at app/blog/<slug>/page.mdx and get routing for free.
  pageExtensions: ["ts", "tsx", "mdx"],

  images: {
    // Next 16 allows only the qualities listed here and silently coerces any other
    // `quality` prop to the nearest one (default: 75 alone). 85 is the service hero
    // (components/service.tsx), the one image on those pages a visitor looks at rather
    // than past. 95 is <PostFigure>, the small AI-generated exercise frames on blog posts,
    // where any extra compression shows. Add a value here before using it in a component,
    // or it will not apply.
    qualities: [75, 85, 95],
  },

  turbopack: {
    // Pin the workspace root. There is an unrelated package-lock.json in the user's home
    // directory, and Turbopack's multi-lockfile heuristic walks up and picks that one —
    // which puts the whole home directory under filesystem watch and makes the inferred
    // root depend on who checked the repo out. Pinning it here is machine-independent.
    root: import.meta.dirname,
  },

  async redirects() {
    // The production build is also served at its `*.vercel.app` aliases, as an indexable
    // duplicate that loads the live GTM container. The analytics gate is decided at build
    // time and can't tell the two hosts apart, so the aliases redirect to the real domain
    // instead. Production only: a preview's own vercel.app URL must keep serving the preview.
    const aliasToCanonical = isProductionDeployment
      ? [
          {
            source: "/:path*",
            has: [{ type: "host" as const, value: ".*\\.vercel\\.app" }],
            destination: `${CANONICAL_ORIGIN}/:path*`,
            permanent: true,
          },
        ]
      : [];
    return [...aliasToCanonical, ...redirectRules];
  },
};

// Turbopack (default in 16) needs remark/rehype plugins named as strings, not imported
// functions. remark-gfm adds GitHub-flavoured markdown table syntax — without it a pipe
// table in a post renders as a literal line of "|" characters instead of a <table>.
const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm'],
  },
});

export default withMDX(nextConfig);
