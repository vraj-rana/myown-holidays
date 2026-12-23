# Repository cleanup audit

This audit covers the current working tree. No existing files were removed or edited.

## Safe cleanup candidates

| Location | Finding |
| --- | --- |
| `src/components/ScrollMorphGallery.tsx` | Unused `AnimationPhase` type and default React import. |
| `src/components/SiteNav.tsx` | Unused `Phone` import. |
| `src/components/destination/DestinationHero.tsx` | Unused `ArrowRight` import. |
| `src/components/destination/DestinationSnapshot.tsx` | Both import declarations are unused. |
| `src/components/VisaExplorer.tsx` | Unused `Clock`, `ArrowUpRight`, and `VisaEligibility` imports, `VISA_TYPES`, `getCardGradient`, and `handleCardClick`. The latter is the only consumer of the local `navigate` binding. |
| `src/components/VisaExplorer.tsx` | `activeDropdown`, `isSticky`, `visibleLimit`, and `hasLoadedMore` values are never read. Their setters and effects still exist. Remove obsolete state carefully, preserving sticky-change events and modal/filter behavior. |
| `src/data/destinations/types.ts` | Unused private `DocumentItem` interface. |
| `src/data/visas.ts` | Unused `B` constant and `visaType` parameter of `getVisaDocumentCategory`. Removing the parameter requires updating callers. |
| `src/components/VisualInspectorHUD.tsx` | Unused `Sliders` import and `color`/`setColor` state. |

## Conditional cleanup

- `masters/airplane_window_transparent.png` is 12,225,862 bytes. It is ignored by Git and has no source references. It appears to be an original for the optimized airplane images. Keep it elsewhere if needed for future editing.
- `VisualInspectorHUD.tsx` is loaded only in development via `src/routes/index.lazy.tsx`. Remove the component, conditional import/render, and its Tailwind source exclusion only if the editing tool is no longer wanted.
- `bunfig.toml` matters for Bun installations. It is optional if the project exclusively uses npm.
- Destination data includes `officialSources`, `lastVerified`, and `visaOnArrivalBadge`, which have no direct consumers outside the data definitions. Consider exposing verification information or removing these fields and their generators if the product does not need them.
- Visa records contain `href` fields, while cards construct links through separate slug maps. The maps in `VisaExplorer` and `ScrollMorphGallery` overlap. Consolidation may reduce maintenance, after checking aliases and fallback behavior.
- The font and WhatsApp entries in the CSP include external hosts. Check actual deployment integrations before narrowing policy or removing duplicate header configuration across `public/_headers`, `src/server.ts`, and `vite.config.ts`.

## Assets and generated files

- All 65 destination images have filename references in source data or components. No exact byte-identical image duplicates were found across `src`, `public`, and `masters`. The other source images, fonts, favicon, and arrival badge also have references. Filename references alone do not prove every image is displayed in every flow.
- The AVIF and WebP airplane variants are responsive/fallback assets used by `HeroWindow`. Keep them unless changing browser support or image loading.
- `.output`, `.tanstack`, `.wrangler`, and `node_modules` are generated/tooling directories. They are not website source and can be regenerated as appropriate. Avoid clearing them during active builds or deployments.
- Files already marked deleted by Git before the audit include the old PNG logo, scene-usa source image, window-frame image, 600-weight Manrope font, and several reports/README files. Those are existing working-tree changes and were left alone.

## Verification

- `npx tsc --noEmit` passed.
- `npm run lint` passed.
- `npx tsc --noEmit --noUnusedLocals --noUnusedParameters` identified the unused symbols above.
- `npm run knip` passed. Production-only Knip flagged the smoke test, Tailwind Vite plugin, and `getDestinationRoutes`; these are used by the test script or Vite configuration and should be retained.
- No build, browser smoke test, or visual verification was performed during this read-only source audit.
