## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Site structure

- Brand and contact details live only in `src/lib/site.ts`; listings in `src/lib/properties.ts`; past deals in `src/lib/portfolio.ts`. Why: one place to change each.
- Shared page pieces are in `src/components/site/`; each nav item is its own route file with its own `head()` built by `seo()` from `src/lib/seo.ts`. Why: per-page titles and share cards.
- Enquiries are validated by `enquirySchema` (`src/lib/enquiry.ts`), saved to the `enquiries` table from server code only, then notified via `notifyOwner`; owners' sell requests follow the same path with `sellerSchema` (`src/lib/seller.ts`) and the `seller_requests` table. Why: visitors must never read enquiries.
- Media is stored in `src/assets/`; hero text uses CSS `animate-in`, not JS-driven initial states. Why: content stays visible before scripts load.
