import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const base = 'https://assets.science.nasa.gov/dynamicimage/assets/science/missions/rst/';
const images = [
  { name: 'Orion Nebula', file: 'STScI-01M912197P56F57W76FA1F75HH', description: 'Eight fields of view reveal a stellar nursery where stars and planetary systems take shape.' },
  { name: 'Carina Nebula Complex', file: 'STScI-01M9127D0NP9VQR3GVYXKY7AYM', description: 'An infrared panorama of the clouds, dust, and stars of the Carina Nebula Complex.' },
  { name: 'Milky Way Core', file: 'STScI-01M91239P2E7R443PXVB8R7Y3H', description: 'A mosaic of 28 fields of view explores the crowded heart of our galaxy.' },
  { name: 'Large Magellanic Cloud', file: 'STScI-01M8PRXMW5SSM5SQ6GC1D3JHFC', description: 'A nearby satellite galaxy reveals its densely populated central bar.' },
  { name: 'Fornax A', file: 'STScI-01M90ZZTSTZEH4SZN6SVCJZVN4', description: 'Faint shells of stars surround a galaxy shaped by past mergers.' },
  { name: 'Abell 3128', file: 'STScI-01M8YEM6DKGDVYNZAXYC0F3DBX', description: 'A deep view of a galaxy cluster and the many galaxies beyond it.' },
  { name: 'Beta Carinae · Coronagraph', file: 'science/first-images/beta-carinae/Roman-Coronagraph-YT-Thumb-1080', description: 'A coronagraph sequence demonstrates starlight suppression. Open NASA’s release below to watch the sequence.' },
];
const imageUrl = (file: string, width: number) => `${base}${file.startsWith('science/') ? file : `releases/2026/12/${file}`}.jpg?fit=clip&w=${width}`;

export default function RomanFirstLight() {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const image = images[selected];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <motion.div className="fixed left-4 top-28 z-20 sm:left-[5%] sm:top-28" animate={reducedMotion || paused || open ? { y: 0, rotate: 0 } : { y: [0, -14, 0], rotate: [-4, 3, -4] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
        <DialogTrigger asChild>
          <button aria-label="Explore Roman Space Telescope’s seven first-image releases" className="group flex w-24 flex-col items-center rounded-xl p-1 text-center outline-none focus-visible:ring-2 focus-visible:ring-amber-200 sm:w-36">
            <svg viewBox="0 0 180 150" className="w-full overflow-visible drop-shadow-[0_0_12px_rgba(186,230,253,0.25)]" aria-hidden="true">
              <defs>
                <linearGradient id="roman-body" x1="0" x2="1"><stop stopColor="#64748b"/><stop offset=".45" stopColor="#f8fafc"/><stop offset="1" stopColor="#94a3b8"/></linearGradient>
                <linearGradient id="roman-foil"><stop stopColor="#fef3c7"/><stop offset=".5" stopColor="#b7791f"/><stop offset="1" stopColor="#fde68a"/></linearGradient>
              </defs>
              <g transform="rotate(-28 90 75)">
                {/* Broad solar-array sunshield behind the telescope. */}
                <path d="M20 78 L40 57 H143 L163 78 L151 113 H31 Z" fill="#172554" stroke="#cbd5e1" strokeWidth="2"/>
                {Array.from({length: 9}, (_, i) => <path key={i} d={`M${38+i*13} 69 V106`} stroke="#60a5fa" strokeWidth=".8"/>)}
                <path d="M30 82 H157 M33 95 H154" stroke="#60a5fa" strokeWidth=".8"/>
                <path d="M65 78 L116 78 L126 116 L56 116 Z" fill="url(#roman-foil)" stroke="#fde68a"/>
                <path d="M66 38 Q90 29 114 38 L114 82 Q90 94 66 82 Z" fill="url(#roman-body)" stroke="#e2e8f0" strokeWidth="1.5"/>
                <ellipse cx="90" cy="38" rx="24" ry="10" fill="#334155" stroke="#f8fafc" strokeWidth="2"/>
                <ellipse cx="90" cy="38" rx="19" ry="7" fill="#020617"/>
                <ellipse cx="90" cy="38" rx="12" ry="4" fill="#0c1628" stroke="#475569"/>
                <path d="M69 44 V77 M111 44 V77" stroke="#fff" opacity=".6"/>
                <path d="M74 85 L70 108 M105 85 L112 108" stroke="#fef3c7" strokeWidth="2"/>
                <text x="90" y="66" textAnchor="middle" fontSize="8" fontFamily="Arial" fill="#334155" fontWeight="bold">ROMAN</text>
                <path d="M116 99 L134 125 M124 122 Q137 111 145 124 Q134 136 124 122" fill="#e2e8f0" stroke="#94a3b8"/>
              </g>
            </svg>
            <span className="-mt-2 rounded-lg border border-amber-100/20 bg-slate-950/80 px-2 py-1.5 text-[9px] leading-relaxed text-amber-100 backdrop-blur-sm transition-colors group-hover:border-amber-100/60 sm:text-[10px]">ROMAN SPACE TELESCOPE<span className="block text-slate-300">Explore first images ↗</span></span>
          </button>
        </DialogTrigger>
      </motion.div>
      <DialogContent className="max-w-5xl max-h-[90dvh] overflow-y-auto border-white/15 bg-[#090d19] text-white">
        <DialogTitle className="pr-6 font-space text-xl">Roman’s First Images</DialogTitle>
        <DialogDescription className="text-slate-400">Nancy Grace Roman Space Telescope · December 2026 · 7 releases</DialogDescription>
        <div className="grid gap-5 md:grid-cols-[1fr_220px]">
          <div className="min-w-0">
            <img key={image.file} src={imageUrl(image.file, 1600)} alt={`${image.name}, NASA Roman release`} className="h-[35dvh] w-full rounded-lg bg-black object-contain sm:h-[48dvh]" />
            <h3 className="mt-4 font-space text-lg">{image.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{image.description}</p>
            <p className="mt-3 text-xs text-slate-500">{selected === 6 ? 'NASA, JPL, Caltech/IPAC, STScI · Processing: Garreth Ruane, Joon Seo' : 'NASA, STScI, Caltech/IPAC · Full image-processing credits in the NASA release.'}</p>
            <a href={selected === 6 ? 'https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-successfully-masks-glare-of-nearby-star-beta-carinae/' : 'https://science.nasa.gov/mission/roman-space-telescope/first-images/'} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-amber-100 hover:text-white">{selected === 6 ? 'Watch the coronagraph sequence at NASA' : 'Explore images and credits at NASA'} <ArrowUpRight size={15}/></a>
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1" aria-label="Roman image releases">
            {images.map((item, index) => <button key={item.file} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`flex items-center gap-2 rounded-lg border p-2 text-left text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200 ${selected === index ? 'border-amber-100/60 bg-amber-100/10 text-amber-100' : 'border-white/10 text-slate-400 hover:border-white/40'}`}><img src={imageUrl(item.file, 160)} alt="" loading="lazy" className="h-10 w-12 shrink-0 rounded object-cover"/><span>{item.name}</span></button>)}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
