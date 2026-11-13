# VEYRO — Luxury storefront + admin

## Run locally (Kali Linux / Zsh)
1. Extract the ZIP and open the folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env` (`cp .env.example .env`).
4. Fill the Supabase Session Pooler settings and secrets in `.env`.
5. Generate a JWT secret with `openssl rand -hex 32`.
6. Set a unique `ADMIN_EMAIL` and strong `ADMIN_PASSWORD`.
7. Run `npm run dev` and open `http://localhost:5000`.

The server creates the required tables/columns at startup. It does not delete existing customer records.

## Supabase values
Use the Session Pooler values from Supabase Connect:
- DB_HOST: `aws-1-ap-southeast-1.pooler.supabase.com`
- DB_PORT: `5432`
- DB_NAME: `postgres`
- DB_USER: `postgres.<your-project-ref>`
- DB_PASSWORD: your private Supabase database password
- DB_SSL: `true`

Never commit or share `.env`. Never put a database password or JWT secret in frontend code.

## Store and admin
- Storefront: `/`
- Admin: `/admin.html`
- Public products: `GET /api/products`
- Admin login: `POST /api/auth/admin-login`
- Admin product endpoints require the returned Bearer token.
- Product photos upload to local `uploads/`. This is suitable for local testing only. On cloud hosting use persistent object storage (e.g. Supabase Storage) or uploaded files may disappear on redeploy.

## Orders and WhatsApp
After a customer places an order, the order is saved in Supabase and the storefront opens WhatsApp with a prefilled order notification addressed to the store number configured in `public/app.js`. The customer must press Send in WhatsApp. This is a click-to-chat handoff, not an automatic WhatsApp message or guaranteed delivery. Admin can review orders at `/admin.html`.

To display your static UPI QR at checkout, save the QR image as `public/payment-qr.png` before starting the server. The order flow records payment as pending. It does NOT verify a UPI screenshot/QR payment or mark orders paid automatically.

## Payments before launch
A static UPI QR can be shown at checkout for manual payment, but payment confirmation must be reconciled manually. For automatic confirmation, integrate a regulated payment gateway (for example Razorpay) with merchant onboarding, server-side order creation, signature verification and webhook verification. Gateway activation may require PAN/KYC, bank details and business verification. Never collect card/UPI PINs on this website.

## Production checklist
- Deploy backend + frontend over HTTPS.
- Use Supabase Storage (or another persistent image store) for product images.
- Set strict `FRONTEND_URL`, strong secrets, and admin password.
- Add privacy, terms, shipping, cancellation/refund policies and contact details.
- Complete payment gateway KYC and test payment webhooks before accepting prepaid orders.
- Configure WhatsApp Business Platform/API if fully automatic outbound notifications are required. A `wa.me` link alone cannot send silently in the background.


## Checkout pricing and payment options
- UPI / QR: no COD fee.
- Cash on Delivery (COD): ₹50 extra when the product subtotal is below ₹500.
- COD orders with a product subtotal of ₹500 or more have free delivery.
- The backend calculates the COD fee itself (the browser cannot choose or override it).
- COD payment is collected by the courier at delivery. UPI QR payments are still manually confirmed.
