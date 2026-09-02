import { PageShell } from '@/components/site-shell'
export const metadata = { title: 'Solar Guide India | Green Tag Solar Energy', description: 'A practical solar guide for Solapur.' }
export default function Guide() {
  return <PageShell eyebrow="Solar guide" title="Start with the right questions." intro="Solar becomes simpler when you know what to look for. Here is a practical starting point for your property."><section className="section"><div className="container guide-grid"><article className="guide-card"><span>01</span><h2>Is my roof suitable?</h2><p>Orientation, shade, structural condition and usable area all matter. A site survey turns these questions into a clear recommendation.</p></article><article className="guide-card"><span>02</span><h2>How much solar do I need?</h2><p>Your monthly bill is a starting point, but load patterns and future needs help determine the right system size.</p></article></div></section></PageShell>
}
