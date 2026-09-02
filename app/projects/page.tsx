import { PageShell, Callout } from '@/components/site-shell'

export const metadata = { title: 'Solar Projects | Green Tag Solar Energy', description: 'Explore rooftop solar installations, EPC work and commissioning details from Green Tag Solar Energy in Maharashtra.' }

const projects = [
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2026_02_23_14_30_IMG_5078.JPG-UF6r6ptTPLAfknUfVZo1ZovzXnZ8Ek.jpeg', title: 'Rooftop solar array', text: 'A rooftop array captured from below, showing the panel structure, wiring routes and support framework working together.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2026_06_05_12_14_IMG_5081-QiMzbasgIef2q3u5Wx94x5ah8XABcT.jpg', title: 'Open-sky generation', text: 'A broad rooftop installation designed to make productive use of available roof area while keeping the surrounding landscape in view.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2026_07_07_17_55_IMG_5083.JPG-ZhWvLE3YTVF0NVMEfSfN0bnPiVFTVw.jpeg', title: 'Installation in progress', text: 'On-site work in progress as the team assembles a raised solar structure with careful attention to access and alignment.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2025_11_21_17_04_IMG_5084.JPG-x3dEEnKUm6mdTiCjMXYGQlD8VDY7xR.jpeg', title: 'Community rooftop', text: 'A large solar canopy over a community-style building, showing how solar can complement everyday public infrastructure.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2026_07_07_18_03_IMG_5079-2q4Nk0cz4zqBF7uWKcuooUs5WNz2Gs.jpg', title: 'Inverter and protection', text: 'A close view of the inverter, DC protection and AC protection equipment arranged for a clean, serviceable installation.' },
]

export default function Projects() { return <PageShell eyebrow="Project perspective" title={<>Work that earns its <em>place.</em></>} intro="A selection of real installation moments from Green Tag Solar Energy. Each site begins with a practical conversation about the property, the load and the right system design."><section className="section"><div className="container projects-gallery">{projects.map((project) => <article className="project-photo" key={project.src}><img src={project.src} alt={project.title} width="1200" height="900" loading="lazy" decoding="async" /><div><p className="eyebrow">Green Tag project</p><h2>{project.title}</h2><p>{project.text}</p></div></article>)}</div></section></PageShell> }
