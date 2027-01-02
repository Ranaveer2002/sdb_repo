# SDB Plantation recovery and testing report

## Inspection and recovery

- Inspected the specified GitHub repository through the GitHub connector and downloaded its production ZIP locally for comparison. The repository index matches the index inside that ZIP. The separate asset manifest points to a different `static/` layout and the root `main.d9a439ef.js` is a separate bundle. The index references `/assets/app.js` instead.
- Inspected both supplied local ZIPs, their file lists, the audit text and the supplied screenshot files. The local source ZIP contains a React project with an esbuild build script. The second ZIP contains a static production build.
- The source photographs match the local production ZIP by file hash. The GitHub ZIP contains several different image files or sizes, so the local source and its matching photos were used as the recovery baseline. The seventh gallery entry is `e0cf96e4fa755b0f.jpg`, also present as the seventh entry in the GitHub index.
- The original archives remain unchanged as checkpoints. The recovered working copy was built separately before packaging.

## Changes

- Removed the automatically generated fresh-stock ticker entry in both languages. The remaining ticker entries ask for availability.
- Retained the gallery, source photographs, bilingual content, animations and the existing visual identity. No Updates or leads page is rendered by the recovered app.
- Made the floating Call link visible beside WhatsApp on desktop and mobile.
- Strengthened field borders and keyboard focus indicators, increased very small text to 12px where used, and adjusted the footer wrapping.
- Reduced hero height and headline size on shorter desktop screens. Adjusted the rates CTA and header for narrow phones.
- Updated enquiry feedback to describe a prepared WhatsApp message. Added phone validation and accessible field names. The visitor must send the message in WhatsApp.
- Added menu expansion state, gallery dialog focus handling and language metadata updates. The opening-hours indicator now uses Bengaluru time.
- Added a local preview command and production build checks.

## Validation

| Check | Result |
| --- | --- |
| Locked dependency installation | Passed with npm ci |
| Production build | Passed |
| Automated build checks | 4 passed, covering local HTML assets, section links, fonts and the seventh gallery photo |
| Chrome responsive checks | Tested at 320, 360, 390, 430, 768, 1024, 1366, 1440 and 1920px in English and Kannada |
| Browser measurements | No document overflow, failed image decodes or floating-button overlap in the tested combinations |
| Browser console | No errors recorded in the tested combinations |
| Interactions | Mobile menu and language switch, gallery opening and Escape, required enquiry fields, phone validation and WhatsApp draft creation exercised |
| Visual comparison | Compared original local production and updated first-fold screenshots at 390 and 1366px |

The original project had no lint or test command. The added tests run with `npm test` after a build. Browser measurements supplement visual review and do not establish that every possible device or interaction has been tested.

## External integrations and remaining checks

- WhatsApp and telephone links use the supplied business numbers. The browser test intercepted the WhatsApp launch and verified the draft URL. No message or call was sent.
- The map is a Google Maps embed and requires external connectivity. Instagram and WhatsApp require their respective services. Their live availability and business account ownership were not verified.
- There is no enquiry backend, delivery confirmation or review publishing service. A visitor must send the prepared WhatsApp message.
- Business details, festival dates and existing marketing statements should be confirmed by the owner before publication. The recovery did not independently verify them.
- No GitHub push or Cloudflare deployment was performed.

## Cloudflare Pages

Use the directory containing package.json as the root, no framework preset, `npm run build` as the build command and `dist` as the output directory. Set `NODE_VERSION=22`. The output is static. The deployment ZIP contains the contents of `dist` at its root.
