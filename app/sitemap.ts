import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap { const routes=['','about','solutions','projects','solar-guide','faq','contact','blogs']; return routes.map(route=>({url:`https://greentagsolarenergy.com/${route}`,lastModified:new Date(),changeFrequency:route==='blogs'?'weekly':'monthly',priority:route===''?1:.8})) }
