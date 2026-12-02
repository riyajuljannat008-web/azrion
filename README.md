# AZRION — Full React E-commerce Store

A responsive multi-page fashion storefront built with React, Vite, React Router and EmailJS.

## Included
- Separate pages for Men, Women, Shoes, Baby and Winter Collection
- Product detail page with large product image, thumbnail gallery, color variants and sizes
- Product quantity selector and add-to-cart
- Cart page with quantity updates, remove item and subtotal
- Checkout page with customer details, delivery address and order summary
- EmailJS order submission integration
- Responsive layout for desktop, tablet and mobile
- Search, wishlist, category navigation and related products

## Run
1. Install Node.js 18 or newer.
2. Extract the ZIP and open the folder in VS Code.
3. Run `npm install`
4. Copy `.env.example` to `.env`
5. Add your EmailJS Service ID, Template ID and Public Key to `.env`
6. Run `npm run dev`

## EmailJS setup
Create an EmailJS account and connect the mailbox where you want orders delivered.
Create an email template and include these template variables:
- `{{order_id}}`
- `{{customer_name}}`
- `{{customer_email}}`
- `{{customer_phone}}`
- `{{delivery_address}}`
- `{{city}}`
- `{{payment_method}}`
- `{{order_items}}`
- `{{subtotal}}`
- `{{delivery_charge}}`
- `{{grand_total}}`
- `{{order_date}}`

Copy the service ID, template ID and public key into `.env`.
Restart the Vite server after changing `.env`.

## Important before launch
- Replace demo products, demo images, prices and contact details in `src/data.js`.
- EmailJS is a client-side notification integration; it does not itself provide a secure order database or payment processing.
- For production, add backend order storage, spam protection/rate limiting, privacy policy, shipping policy and real payment integration.
- Product photos are loaded from Unsplash and need an internet connection.
