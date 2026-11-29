import { firm } from '../data/site'

const MAP_PLACE_ID = 'ChIJZ0SZvZCFHjkRRrh-Vq1tgmY'

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${firm.phone.wa}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const directionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=Bahu+Plaza+North+Block%2C+Jammu&destination_place_id=${MAP_PLACE_ID}`

export const mapOpenUrl =
  `https://www.google.com/maps/search/?api=1&query=Bahu+Plaza+North+Block+Jammu&query_place_id=${MAP_PLACE_ID}`

export const mapEmbedUrl =
  `https://maps.google.com/maps?q=${firm.geo.lat},${firm.geo.lng}&z=17&output=embed`

export const telUrl = `tel:${firm.phone.e164}`

export const mailUrl = (subject?: string): string =>
  `mailto:${firm.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export function enquiryMessage(name: string, requirement: string, details: string): string {
  let message = `Name: ${name}\nRequirement: ${requirement}`
  if (details.trim()) message += `\nDetails: ${details.trim()}`
  return message
}
