# Copilot instructions

## Project and tooling

- This is a React 19 + TypeScript 7 application built with Vite 8.
- The root entry is `src/main.tsx`; `src/App.tsx` renders `SimpleEditor`.
- The editor implementation is Tiptap 3.
- Package scripts are in `package.json`.
- Use `npm` for dependency and script operations. `package-lock.json` is the package-manager lockfile.

## Build, lint, and validation

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

- `npm run build` runs `tsc -b` and then `vite build`.
- `npm run lint` runs Oxlint. Arguments are forwarded to Oxlint, so a focused lint can use `npm run lint -- <path>`; for example, `npm run lint -- src/App.tsx`.
- There is currently no test script and no test files in the repository. Do not report a test command as available. Add and configure a test runner before introducing test-suite instructions.

## High-level architecture

- `src/main.tsx` creates the React root and mounts `src/App.tsx` under `StrictMode`.
- `src/App.tsx` renders the document review experience from `src/features/document-review/`.
- `DocumentReview` owns the active Tiptap instance, document content, toolbar, table of contents, and revision pinpointing. The older `SimpleEditor` remains available as a template under `src/components/tiptap-templates/simple/`.
- Tiptap content and configuration are organized under `src/`:
  - `tiptap-templates/simple/` composes the editor page and loads initial content from `data/content.json`.
  - `tiptap-ui/` contains feature controls such as marks, lists, headings, links, and search/replace.
  - `tiptap-ui-primitive/` contains low-level toolbar, button, popover, tooltip, and related UI primitives.
  - `tiptap-node/` contains custom node extensions, React node views, and node-specific SCSS.
  - `tiptap-extension/` contains shared Tiptap extension definitions.
  - `hooks/` and `lib/` contain editor, browser, selection, shortcut, and upload helpers.

The configured `@` alias resolves to `src/`. It is defined in `vite.config.ts` and mirrored in `tsconfig.app.json`.

## Tiptap patterns

- Configure the active `useEditor` instance in `src/features/document-review/useDocumentEditor.ts`; register custom nodes there before the corresponding controls can operate. `SimpleEditor` remains a separate template example.
- Keep Tiptap behavior in hooks when a control needs reusable state or commands. The common pattern is a feature directory with:
  - camelCase `use*.ts` files for editor capability and command logic,
  - PascalCase `*.tsx` files for React components,
  - `index.tsx` for barrel exports.
- Controls should resolve the active editor through `useTiptapEditor(providedEditor)`. It supports an explicitly provided editor and the current `EditorContext`, and can follow the active page editor stored in Tiptap storage.
- Guard UI availability against the installed extension set with `isExtensionAvailable` or schema/selection helpers from `@/lib/tiptap-utils`.
- For custom Tiptap nodes, define an exported `Node.create(...)` extension and, when a React node view is needed, pair it with `ReactNodeViewRenderer` and an implementation component.
- Preserve Tiptap command type augmentation for custom commands, as in `ImageUploadNodeOptions` and `declare module "@tiptap/react"`.
- Toolbar controls use `data-active-state="on|off"` and `aria-pressed` for active formatting state. Keep the existing primitive `Button`, `Toolbar`, and popover components instead of introducing parallel primitives.
- Register keyboard handling and platform shortcut display through the shared helpers in `@/lib/tiptap-utils`; do not duplicate platform/shortcut logic in controls.

## Feature organization and naming

- Place new feature code under `src/features/<feature-name>/`, using kebab-case for the directory name.
- Keep all directory names in kebab-case.
- Export the feature entry point from `index.tsx`; place feature-specific components in a sibling `components/` directory.
- Use PascalCase for React component filenames and component symbols, for example `FeatureToolbar.tsx`.
- Use camelCase for custom hook filenames and symbols, retaining the `use` prefix, for example `useDocumentEditor.ts`.
- Use kebab-case for utility, service, and type-definition filenames, for example `document-data.ts`.
- Colocate feature-specific hooks, utilities, styles, and tests with their feature unless they are genuinely shared.
- Keep shared reusable Tiptap UI under `src/components/tiptap-ui/` and shared primitives under `src/components/tiptap-ui-primitive/`; add only feature-specific UI to `src/features/<feature-name>/`.

## Styling and responsive behavior

- Use SCSS for editor and component styles. Feature-specific styles live beside their Tiptap nodes/templates where practical.
- `src/index.css` imports the shared Tiptap variables and keyframe definitions and contains the application shell variables.
- Preserve the template's dark-mode and mobile behavior. `ThemeToggle` adds or removes `dark` on `document.documentElement`; toolbar layout switches based on `useIsBreakpoint`.
- The editor wrapper and toolbar position themselves for cursor visibility and mobile overlays. Changes to `SimpleEditor` must account for `useCursorVisibility`, viewport height, search/replace, and mobile view state.

## Important implementation details

- Initial document data is JSON; Tiptap receives it directly in `useEditor`.
- `handleImageUpload` is currently a demo implementation. It validates a 5 MB maximum and simulates upload progress, then returns a fixed placeholder URL. Replace the implementation when adding production upload behavior; do not treat the placeholder URL as a backend integration.
- Oxlint is configured in `.oxlintrc.json` with React, TypeScript, and Oxc plugins. The baseline lint may report existing React Fast Refresh and effect-state warnings even when it exits successfully.
- TypeScript build settings enforce `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax`. `allowArbitraryExtensions` and the `@/*` path alias are enabled for the application build.
