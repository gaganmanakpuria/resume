# Resume Studio

A polished, responsive three-step resume builder built with React 19. Users choose a starting point, edit a complete resume with live preview, review practical quality signals, and export a searchable, watermark-free PDF through the browser print dialog.

## Features

- Template filtering, preview, file import entry point, role and experience targeting
- Locally persisted, versioned resume draft with realistic demonstration content
- Full-screen editor with section navigation, editable and duplicable experience cards, guidance, and contextual mock AI review
- Live professional document preview that preserves content across style choices
- Consolidated ATS, content, formatting, and job-match review with field-level fixes
- A4 and US Letter output, editable file name, and print-based PDF export
- Responsive editor/preview tabs and accessible keyboard focus states

AI actions are local demonstrations and only rewrite facts already supplied by the user. There is no backend, authentication, billing, or external AI service.

## Development

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm test -- --watchAll=false
npm run build
```

Draft data is stored in the browser under `resume-studio-draft-v2`. Clear local storage to restore the seeded example.

## Release limitations

PDF creation uses the browser print dialog rather than a PDF generation service. Output remains selectable text, but the browser controls the final filename, margins, headers, link annotations, and pagination; users must verify the print preview before saving. There is no cloud sync, authentication, account deletion, or server-side recovery. Projects, certifications, languages, awards, and custom sections are shown as unavailable rather than pretending to save content that cannot yet be rendered.

Drafts and pending offline edits are stored only in this browser under `resume-studio-draft-v2` and `resume-studio-pending`. A pre-migration or corrupt-data backup is retained under `resume-studio-draft-backup` for manual recovery.
