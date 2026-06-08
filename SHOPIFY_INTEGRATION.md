# Shopify Integration Guide

This document explains how to integrate your Nigous website with your Shopify store.

## Overview

Your website has been updated to connect with Shopify for:
- **Product Management**: Products are fetched directly from your Shopify store
- **Inventory Sync**: Product availability and pricing stay in sync
- **Checkout**: Customers are redirected to your Shopify checkout for secure payments

## Setup Instructions

### Step 1: Get Your Storefront Access Token

1. Go to your **Shopify Admin** dashboard
2. Navigate to **Settings** → **Apps and sales channels** → **Develop apps**
3. Click **Create an app** (if you haven't already)
4. Name it "Nigous Storefront" or similar
5. Go to the **Configuration** tab
6. Under **Admin API access scopes**, enable these scopes:
   - `read_products`
   - `read_product_listings`
   - `read_orders`
   - `write_checkouts`
   - `read_checkouts`
7. Click **Save**
8. Go to the **API credentials** tab
9. Copy your **Storefront Access Token**

### Step 2: Configure Environment Variables

1. In your project root, create a `.env.local` file (copy from `.env.local.example`):
   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` and paste your Storefront Access Token:
   ```
   NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=your_token_here
   ```

3. Save the file

### Step 3: Update Your Order Page

The website now has two versions of the order page:

- **`app/order/page.tsx`** - Original version with hardcoded products
- **`app/order/page-shopify.tsx`** - New Shopify-integrated version

To use the Shopify version:

```bash
# Backup the original
mv app/order/page.tsx app/order/page-original.tsx

# Use the Shopify version
mv app/order/page-shopify.tsx app/order/page.tsx
```

### Step 4: Install Dependencies and Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000/order` to see your Shopify products!

## How It Works

### Product Fetching

The `lib/shopify.ts` file contains the `fetchShopifyProducts()` function that:
1. Queries your Shopify store via the Storefront API
2. Retrieves product titles, descriptions, prices, images, and variants
3. Returns the data to your order page

### Checkout Flow

When a customer clicks "Proceed to Checkout":
1. The cart items are sent to Shopify
2. A checkout session is created
3. The customer is redirected to your Shopify checkout page
4. After payment, they're redirected back to your store

## Troubleshooting

### "No products found" error

**Issue**: The page shows no products.

**Solution**:
1. Verify your Storefront Access Token is correct in `.env.local`
2. Check that you have products in your Shopify store
3. Ensure the required API scopes are enabled
4. Check browser console for GraphQL errors

### Checkout not working

**Issue**: Clicking "Proceed to Checkout" doesn't redirect to Shopify.

**Solution**:
1. Verify your store domain is correct in `lib/shopify.ts` (should be `blender-9894.myshopify.com`)
2. Check that `write_checkouts` scope is enabled
3. Look for errors in the browser console

### Images not showing

**Issue**: Product images don't display.

**Solution**:
1. Ensure your Shopify products have images uploaded
2. Check that the images are published to the Storefront sales channel
3. Verify CORS is not blocking image requests

## File Structure

```
nigous/
├── lib/
│   └── shopify.ts                 # Shopify API integration
├── app/
│   └── order/
│       ├── page.tsx               # Current order page (Shopify version)
│       └── page-original.tsx       # Backup of original page
├── .env.local                      # Your Storefront Access Token (not in git)
├── .env.local.example              # Template for environment variables
└── SHOPIFY_INTEGRATION.md          # This file
```

## API Reference

### `fetchShopifyProducts()`

Fetches all products from your Shopify store.

```typescript
const products = await fetchShopifyProducts();
```

**Returns**: Array of Shopify products with variants and images

### `createShopifyCheckout(lineItems)`

Creates a checkout session and returns the checkout URL.

```typescript
const checkout = await createShopifyCheckout([
  { variantId: 'gid://shopify/ProductVariant/123', quantity: 1 }
]);
window.location.href = checkout.webUrl;
```

**Parameters**:
- `lineItems`: Array of `{ variantId, quantity }`

**Returns**: Checkout object with `webUrl`

## Next Steps

### Customization

You can customize the order page by:
1. Changing colors and styling in `app/order/page.tsx`
2. Adding more product options (size, material, etc.)
3. Implementing a wishlist feature
4. Adding product reviews from Shopify

### Deployment

To deploy your website with Shopify integration:

1. **Vercel** (Recommended):
   ```bash
   npm install -g vercel
   vercel
   ```
   - Add `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` to environment variables

2. **Other Platforms**: Follow your platform's guide for Next.js apps and environment variables

### Additional Features

Consider adding:
- Product search and filtering
- Customer accounts and order history
- Wishlist functionality
- Product recommendations
- Email notifications

## Support

For issues with:
- **Shopify API**: Visit [Shopify Developer Docs](https://shopify.dev)
- **Next.js**: Visit [Next.js Documentation](https://nextjs.org/docs)
- **Your Website**: Check the troubleshooting section above

## Security Notes

⚠️ **Important**: 
- Never commit `.env.local` to version control
- Your Storefront Access Token is public-facing (it's designed to be)
- For sensitive operations, use a backend API with private tokens
- Always validate and sanitize user input on the backend
