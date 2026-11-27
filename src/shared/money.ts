const wholeFrancs = new Intl.NumberFormat('en-RW')

export function formatPrice(amount: number) {
  return `${wholeFrancs.format(amount)} RWF`
}
