'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, IndianRupee } from 'lucide-react'

export function SolarCalculator() { const [bill, setBill] = useState(5000); const monthlySavings = Math.round(bill * .72); const annual = monthlySavings * 12; const system = Math.max(1, Math.round(bill / 1100)); return <div className="calculator"><div className="calc-label"><span>Current monthly electricity bill</span><strong><IndianRupee size={22} />{bill.toLocaleString('en-IN')}</strong></div><input type="range" min="1000" max="50000" step="500" value={bill} onChange={e => setBill(Number(e.target.value))} aria-label="Current monthly electricity bill in rupees" /><div className="range-labels"><span>₹1,000</span><span>₹50,000</span></div><div className="calc-result"><span>Indicative annual saving</span><strong>₹{annual.toLocaleString('en-IN')}</strong><small>Suggested starting size: approximately {system} kW</small></div><Link href="/contact" className="button button-primary">Get a tailored estimate <ArrowRight size={17} /></Link></div> }
