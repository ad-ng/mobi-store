export const freeDeliveryMinimum = 80000
export const deliveryFee = 3000

export function getDeliveryFee(subtotal: number) {
  return subtotal >= freeDeliveryMinimum ? 0 : deliveryFee
}
