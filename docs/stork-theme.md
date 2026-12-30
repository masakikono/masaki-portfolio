# STORK COFFEE display theme
Light / Dark / Auto are available on the shared header, with Japanese and English labels. Auto is the default and follows OS changes through CSS. Manual choice is stored only in the browser under mk_portfolio_theme; storage failures do not prevent switching. No account or marketing data is collected by the theme feature.

The light palette is warm off-white, navy actions, charcoal text and bronze accents. The dark palette retains dark navy with gold accents. The existing images, journey, tools and account flows are unchanged except for visual classes. Resume printing and social preview art retain their fixed colors.

No new dependencies, paid features, analytics, cookies, or security header changes. Test the three options at narrow and wide widths, in both languages, across navigation/reload and OS changes; confirm sign-in and account records in a separately authorized environment. Use synthetic/demo records locally; never deploy demo mode or enable live authorization on an arbitrary preview host. Do not merge into master until the owner reviews the UI.

Run: node --test tests/theme.test.mjs tests/gear.test.mjs tests/member.test.mjs
