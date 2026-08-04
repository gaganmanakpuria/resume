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

Draft data is stored in the browser under `resume-studio-draft-v1`. Clear local storage to restore the seeded example.
