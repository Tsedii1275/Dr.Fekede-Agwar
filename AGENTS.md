## Project architecture
- Keep the professional profile as a single editorial page with hash navigation, as requested; reusable profile sections live in `src/components/profile`.
- Store professional content and optional verified destinations in `src/data/profile.ts` so updates do not require layout changes.
- Media accepts only validated YouTube URLs; unavailable media and external contact channels must not be fabricated or represented as operational.
- Use semantic dark design tokens in `src/styles.css` and honor reduced-motion preferences for every animation.
