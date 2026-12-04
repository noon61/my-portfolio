export default function Signature(){
return <h1 className="signature signature-calligraphy" aria-label="mahiru okita">mahiru okita<style>{`
@import url('https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap');
.signature.signature-calligraphy{font-family:'Mrs Saint Delafield','Allura',cursive;font-size:clamp(76px,16vw,210px);font-weight:400;line-height:1.35;letter-spacing:0;white-space:nowrap;text-shadow:none;padding:0 .12em;animation:signature-reveal 2.8s 1.45s cubic-bezier(.4,0,.25,1) both}
@keyframes signature-reveal{from{clip-path:inset(0 100% 0 0);opacity:0}8%{opacity:1}to{clip-path:inset(0 0 0 0);opacity:1}}
@media(prefers-reduced-motion:reduce){.signature.signature-calligraphy{animation:none;clip-path:none;opacity:1}}
`}</style></h1>
}