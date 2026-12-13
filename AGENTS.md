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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site content is European Portuguese; facts come only from the client's commercial presentation (no invented phone, address, clients, stats, prices or certifications). Why: client requirement.
- Shared copy (email, nav, areas, professions) lives in src/lib/site.ts; form schemas in src/lib/forms.ts. Why: single source of truth.
- Forms have no backend: the proposal form hands off to WhatsApp (proposalWhatsappHref), the candidate form to a prefilled mailto; both say nothing was sent yet. Every company CTA goes to WhatsApp, every recruitment CTA to mailto. Why: consistent, honest flows.
- Images live in public/images (plain files, not Lovable CDN pointers). Why: site must also deploy on Vercel.
- Official logo PNGs are kept unchanged in /LOGO (source of truth); the site serves only derived copies in public/images/logo (header logo, marquee swoosh as a CSS mask, favicons). Why: root folders are not served, originals stay byte-identical.
- vercel.json builds with NITRO_PRESET=vercel; Lovable hosting keeps the default Cloudflare target. Why: dual deploy targets.
- CTAs: "Pedir proposta" links to wa.me via WHATSAPP_NUMBER in src/lib/site.ts (empty → disabled state, never a fake number); "Recrutamento" is a mailto to the official email. Why: single config point for contacts.
- The textured deep blue (body::before, fixed) is the continuous page background; home sections are transparent and photo sections use PhotoBg as a masked window over it (subtle scroll parallax only desktop + no reduced motion); no entry animations, no sparks, no slide-like numbering. Why: client wants a continuous corporate site.
- Photo contrast uses neutral gradients around overlaid text, never blue veils or reduced image opacity; the hero is one full-bleed composition (client-selected black overlay, Ken Burns, same on mobile and desktop), and industrial-photo defines per-image framing. Why: preserve image detail and mobile readability without changing content.
- The Quem Somos globe (src/components/site/WorkMap.tsx) is a three.js sphere textured with public/images/globo-satelite.webp (plain public-domain NASA Blue Marble world, no baked overlays); src/lib/globe-countries.ts (Natural Earth 50m, England from map-units) holds each pin point and simplified [lon,lat] rings for tap hit-testing. Loop: zoom out to the whole globe, zoom into a country, show its HTML pin + flag/name label (projected each frame, only during that country's hold), next; flag chip buttons with aria-pressed; static with all pins under reduced motion; no map library or tiles. The IMPIC box (number only) sits under the Quem Somos paragraphs; it opens a dialog whose «Ver documento» renders, with pdf.js inside the dialog (PdfViewer.tsx), a byte-identical copy (public/docs/certificado-impic.pdf) of the client's root `certificado IMPIC.pdf`. Why: real imagery and real document, offline, both hosts.

- «O nosso compromisso» (src/components/site/Commitments.tsx) sits right after Quem Somos on a continuous black stage; the selected card widens (desktop) or expands (mobile) to reveal its detail panel; buttons with aria-pressed. Why: must not depend on hover alone.
- SpecialtiesSelector owns the single-selection specialty panel, consuming literal SPECIALTIES copy and local industrial photos; semantic buttons use aria-pressed and aria-controls. Why: accessible selection without changing shared facts or CTA destinations.
