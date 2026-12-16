// Shared by the cart and the payment API so that both show the same total.
export const FREE_SHIPPING_THRESHOLD = 30000;
const SHIPPING_COST = 1200;

export function getShippingCost(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST;
}
