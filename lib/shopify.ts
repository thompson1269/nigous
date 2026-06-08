// Shopify Storefront API Integration
// This file handles all Shopify API calls for the storefront

const SHOPIFY_STORE = 'blender-9894.myshopify.com';
const SHOPIFY_STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';

interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
    };
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        price: {
          amount: string;
        };
        selectedOptions: Array<{
          name: string;
          value: string;
        }>;
      };
    }>;
  };
  images: {
    edges: Array<{
      node: {
        src: string;
        alt: string;
      };
    }>;
  };
}

interface ShopifyCheckout {
  id: string;
  webUrl: string;
}

export async function fetchShopifyProducts(): Promise<ShopifyProduct[]> {
  const query = `
    query {
      products(first: 10) {
        edges {
          node {
            id
            title
            handle
            description
            priceRange {
              minVariantPrice {
                amount
              }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price {
                    amount
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
            images(first: 10) {
              edges {
                node {
                  src
                  alt
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(`https://${SHOPIFY_STORE}/api/2024-01/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();
    return data.data?.products?.edges?.map((edge: any) => edge.node) || [];
  } catch (error) {
    console.error('Error fetching Shopify products:', error);
    return [];
  }
}

export async function createShopifyCheckout(
  lineItems: Array<{ variantId: string; quantity: number }>
): Promise<ShopifyCheckout | null> {
  const mutation = `
    mutation CreateCheckout($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          id
          webUrl
        }
        checkoutUserErrors {
          message
        }
      }
    }
  `;

  const variables = {
    input: {
      lineItems: lineItems.map((item) => ({
        variantId: item.variantId,
        quantity: item.quantity,
      })),
    },
  };

  try {
    const response = await fetch(`https://${SHOPIFY_STORE}/api/2024-01/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query: mutation, variables }),
    });

    const data = await response.json();
    return data.data?.checkoutCreate?.checkout || null;
  } catch (error) {
    console.error('Error creating Shopify checkout:', error);
    return null;
  }
}

export function mapShopifyProductToLocal(shopifyProduct: ShopifyProduct) {
  // Map Shopify product to local product format
  return {
    id: shopifyProduct.handle,
    name: shopifyProduct.title,
    subName: 'Blend anywhere, anytime.',
    price: shopifyProduct.priceRange.minVariantPrice.amount,
    description: shopifyProduct.description,
    shopifyId: shopifyProduct.id,
    variants: shopifyProduct.variants.edges.map((edge) => edge.node),
    images: shopifyProduct.images.edges.map((edge) => edge.node),
  };
}
