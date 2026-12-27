# Baker Highwaymen Legacy checkout release
This branch preserves existing site design and adds cart, authoritative Stripe prices, fulfillment and inventory protection. It **does not enable real payments**. No tax registration or Stripe Tax dashboard changes are made on behalf of the artist.

## Environment configuration
- Vercel Marketplace: import the artist's existing/live Stripe account, connect production only. Official integration provides `STRIPE_SECRET_KEY`; the code rejects test keys in production and rejects live keys in previews.
- Private Vercel Blob `BLOB_READ_WRITE_TOKEN`: existing native store. Separate live and sandbox ledger paths; ledger contains only internal artwork, session IDs, status and amount, not customer names/addresses/cards. Protect preview branch and credentials.
- Create a Stripe webhook (per environment), HTTPS /api/stripe/webhook, for checkout.session.completed, checkout.session.expired, checkout.session.async_payment_succeeded, checkout.session.async_payment_failed, payment_intent.succeeded, payment_intent.canceled. Store its signing secret as `STRIPE_WEBHOOK_SECRET` for corresponding environment only.
- Test only: configure restricted sandbox secret via integration (or STRIPE_SANDBOX_RESTRICTED_KEY), and set BHL_SANDBOX_CHECKOUT_ENABLED=true after webhook setup.
- Production: BHL_CHECKOUT_ENABLED and BHL_TAX_READY both must be true. Artist controls BHL_TAX_READY after confirming Maine registration and collection configuration. Stripe automatically calculates actual tax from checkout; registration and product classification are artist responsibilities. Never set either launch flag before the complete sandbox acceptance test and Pro upgrade.

## Acceptance checks
1. Confirm all 22 catalog price IDs and amounts (USD, exclusive tax) in correct account. Test add/remove and persisted cart. Reject duplicate/unknown IDs; do not trust client price.
2. Complete sandbox payment for contiguous US, inspect paid status and sold artwork lock, and verify the webhook's signed event and Stripe customer shipping details. Simulate concurrent attempts on same work. Verify no unauthorized capture for AK, HI, territories, and invalid ZIPs (a temporary authorization may appear; verify canceled).
3. Test cancellation and expiry, card decline and webhook retries. No payment can be captured if invoice totals, line items, currency, shipping state or automatic tax status fails verification.
4. Enable payment success notifications/receipts in Stripe Dashboard, confirm account payouts and bank; do not make a real test charge. Verify live env scope and callback.
5. If a checkout creation failure is ambiguous, inventory is intentionally held until the Stripe session is verified: inspect Stripe by metadata bhl_order before any manual release. Never release a paid or still-payable session. Review events if webhook delivery fails, and retry in Stripe Dashboard.

Operational note: No owner email delivery service is embedded; Stripe remains the authoritative dashboard for customer shipping, payment receipts and order notification settings. No custom domain DNS changes are included.