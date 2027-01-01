// Site-wide strings shared by App Router metadata (app/layout.jsx) and UI components.
export const siteTitle = 'ODDWORD GARDEN - Digital Garden at oddward.space'

// Absolute base for social preview images and other metadata URLs.
export const siteUrl = 'https://garden.oddward.space'

// Contact form endpoint: the oddward-site Worker (worker/index.ts in that repo).
export const contactEndpoint = 'https://www.oddward.space/api/send'

// Contact address, stored as reversed base64 so scrapers can't pick it out of the
// page or the JS. Only call this on a click, and never render the result.
const encodedContactEmail = '=U2YhB3cuQmchdHZk9GQ5VGa'
export const getContactEmail = () => atob([...encodedContactEmail].reverse().join(''))
