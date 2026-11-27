export const storeLocation = 'Nyamirambo, Biryogo Kukagari'

export const storePhones = [
  { display: '0782 504 665', international: '+250782504665' },
  { display: '0738 398 009', international: '+250738398009' },
] as const

export const whatsappUrl = `https://wa.me/${storePhones[0].international.slice(1)}`
