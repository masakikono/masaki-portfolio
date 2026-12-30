# STORK COFFEE gear placement

No actual affiliate URL is set. Guests see a placement only when its approved direct Amazon Japan product URL is configured in the matching repository variable (STORK_GEAR_EY_URL, STORK_GEAR_ROAST_URL, STORK_GEAR_BREW_URL, STORK_GEAR_CUP_URL). Use canonical https://www.amazon.co.jp/dp/ASIN?tag=YOUR-APPROVED-TAG. Do not use shortened links, generic searches, private identifiers, or unapproved tags. Confirm the exact product and program approval before setting each variable. Other providers are deliberately unsupported until their terms are reviewed.

Only the Cloudflare production workflow sets live mode. Vercel stays noncommercial, and the host is independently checked. The component hides ads for signed-in members and whenever session status is unknown. No ad network, cookies, user identifiers, or third-party scripts are added.

Local visual demo: NEXT_PUBLIC_MEMBER_MODE=demo NEXT_PUBLIC_GEAR_MODE=preview npm run dev. Open localhost; sign in to the simulated account to hide gear cards. No production authentication, no data transfers. Do not deploy demo mode.
