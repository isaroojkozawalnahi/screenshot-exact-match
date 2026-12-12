<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All portfolio text and links live in `src/content/profile.ts`; section components in `src/components/portfolio/` only render it. Why: content changes stay in one file and facts are never duplicated.
- The site is a single page (`src/routes/index.tsx`) with hash-anchor sections; section ids come from `navItems`. Why: the header nav and scroll highlighting depend on matching ids.
- The site is dark-only: palette, fonts, glows and card shadows are tokens in `src/styles.css` (`:root`), written in oklch with the source hex in a comment. `primary` is the button/accent fill, `brand` is the light highlight for hovers, markers and italic accent words; never use `primary` as text or icon colour. Why: it lacks contrast on the dark surfaces.
- Italic highlight words in headings use the `Accent` component (`Section.tsx`), and cards share the `card` class string in `Sections.tsx`. Why: one place to change the editorial look.
- The page backdrop is one fixed radial gradient on `body` built from the `glow-bright`, `glow` and `background` tokens; sections stay transparent or use a low-alpha `surface` so it shows through. Why: an opaque section background hides the gradient.
- Background ornaments (lilies, paw prints) use the `ornament` colour token and are inline SVG in `src/components/portfolio/Decor.tsx`, always inside an `aria-hidden`, `pointer-events-none` layer behind a `relative` content wrapper. Why: they must never block clicks, reach screen readers or sit over text.
