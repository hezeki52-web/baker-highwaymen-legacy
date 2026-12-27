# Stripe sandbox checkout
This branch is a test-only preview. Never set a live key for STRIPE_SANDBOX_RESTRICTED_KEY. It only accepts an rk_test_ restricted key from the connected sandbox; configure it as a Sensitive Preview-only environment variable in Vercel. No key is stored in this repo. Use least-privilege Checkout Sessions write access. Existing sandbox product prices are mapped by artwork ID. Prices are sourced from Stripe and verified against the website catalog.
 
Before enabling real checkout:
- Complete live Stripe business identity, bank payout verification and live Stripe account connection.
- Confirm tax registration with tax professional; configure origin, product tax code, tax-exclusive prices and applicable registrations; test taxability in sandbox. No tax enabled in this branch.
- Build atomic per-original inventory reservations and durable order state, with idempotency keys recorded before creating a session; create signed raw-body event handlers for checkout.session.completed, checkout.session.async_payment_succeeded, checkout.session.async_payment_failed and expiration. Retrieve current Stripe session and validate record, amount and address before fulfillment. Verify events, deduplicate durably, handle out-of-order events and release reservations. Do not fulfill on the return page.
- Enforce shipping destination before charging: hosted Checkout can allow changing the state, so the pre-check here does not enforce state at Stripe. Choose an address-validation approach that prevents paid orders outside the contiguous US (48 states and DC) before launch. Do not enable live transactions until that is verified.
- Set appropriate shipping, returns/refunds, customer support, privacy, receipt settings and any payout preferences.
- Test duplicate payment attempts, stock locks, canceled sessions, webhook retries and failures. Launch only after successful end-to-end verification.
