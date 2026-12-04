export default function Signature(){
return <h1 className="signature signature-calligraphy" aria-label="mahiru okita"><svg aria-hidden="true" width="0" height="0" style={{position:'absolute'}}><defs><filter id="signature-paper-ink" x="-10%" y="-20%" width="120%" height="140%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="17" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 3.8 -1.65" result="texture"/><feComposite in="SourceGraphic" in2="texture" operator="in" result="ink"/><feTurbulence type="fractalNoise" baseFrequency=".12 .42" numOctaves="2" seed="8" result="edge"/><feDisplacementMap in="ink" in2="edge" scale="1.1" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg><span className="signature-ink">mahiru okita</span><style>{`
@import url('https://use.typekit.net/jgx0ubu.css');
.signature.signature-calligraphy{font-family:'mvb-sacre-bleu','Allura',cursive;font-size:clamp(76px,16vw,210px);font-weight:400;line-height:1.35;letter-spacing:0;white-space:nowrap;text-shadow:none;padding:0 .12em;animation:signature-reveal 2.8s 1.45s cubic-bezier(.4,0,.25,1) both}
.signature-ink{display:inline-block;filter:url(#signature-paper-ink)}
@keyframes signature-reveal{from{clip-path:inset(0 100% 0 0);opacity:0}8%{opacity:1}to{clip-path:inset(0 0 0 0);opacity:1}}
@media(prefers-reduced-motion:reduce){.signature.signature-calligraphy{animation:none;clip-path:none;opacity:1}}
`}</style></h1>
}