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

## Portfolio architecture
- Keep editable biography, projects, and contact validation in `src/lib/portfolio.ts`; shared data prevents inconsistent facts across sections.
- Use a single scrolling index with accessible section anchors for this explicitly scrolling portfolio; the leaf route owns its metadata.
- Keep portfolio styling in semantic tokens and shared classes in `src/styles.css`, and use Button variants for actions; this preserves one consistent visual language.
- Send validated contact messages through EmailJS's browser REST API using public configuration in `src/lib/contact-email.ts`; show success only after acceptance and keep fields on failure so visitors can retry.
- Keep absent personal photos clearly marked and suppress unsupplied project/social URLs; public content must never imply invented evidence.
- Emit app analytics through `window.__lovableEvents?.track?.()` inside the handler that already runs the moment, and register each `project.*` event in `.lovable/events.json`; built-in page views already count visits, so never emit a page-view or session twin.
