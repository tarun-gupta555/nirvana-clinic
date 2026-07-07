// ---------------------------------------------------------------------------
// CLINIC CONFIG — replace these placeholder values with the real details.
// Every WhatsApp / Gmail / phone / map link in the site pulls from here,
// so updating this one file updates the whole website.
// ---------------------------------------------------------------------------

export const CLINIC = {
  name: "Dr Pratik's Nirvana Skin & Hair Clinic",
  shortName: 'Nirvana Skin & Hair Clinic',
  tagline: 'Where Skin & Hair Find Their Nirvana',
  phoneDisplay: '+91 98765 43210', // TODO: replace with real clinic number
  phoneRaw: '919876543210', // country code + number, no + or spaces (for wa.me links)
  email: 'care@nirvanaskinclinic.com', // TODO: replace with real clinic email
  address: 'Civil Lines, Jhansi, Uttar Pradesh - 284001', // TODO: confirm exact address
  mapEmbedUrl:
    'https://www.google.com/maps?q=Jhansi,Uttar+Pradesh&output=embed',
  instagram: 'https://instagram.com/', // TODO: replace with real handle
  facebook: 'https://facebook.com/', // TODO: replace with real page
  workingHours: 'Mon – Sat: 10:00 AM – 7:00 PM',
}

// Builds a wa.me link with a pre-filled message
export function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${CLINIC.phoneRaw}?text=${encoded}`
}

// Builds a Gmail compose link with pre-filled subject + body
export function buildGmailLink({ subject, body }) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: CLINIC.email,
    su: subject,
    body,
  })
  return `https://mail.google.com/mail/?${params.toString()}`
}
