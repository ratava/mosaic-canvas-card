import{Q as e}from"./mosaic-canvas-card.js";var t=e=>{let t=Number(e);return Number.isFinite(t)?t:0};function n(n){let r=t(n.pct),i=t(n.width),a=t(n.height),o=104*r/100,s=112-o;return e`<svg viewBox="0 0 60 120" width=${i} height=${a}
      xmlns="http://www.w3.org/2000/svg" style="display:block;overflow:visible">
    <defs>
      <linearGradient id="cyl-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%"   stop-color="rgba(0,0,0,0.28)"/>
        <stop offset="35%"  stop-color="rgba(255,255,255,0.09)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0.22)"/>
      </linearGradient>
      <clipPath id="cyl-clip">
        <rect x="3" y=${8} width="54" height=${104}/>
      </clipPath>
    </defs>
    <!-- Empty body -->
    <rect x="3" y=${8} width="54" height=${104} fill="rgba(0,0,0,0.22)"/>
    <!-- Liquid fill -->
    <rect x="3" y=${s} width="54" height=${o} style="fill:${n.color}" clip-path="url(#cyl-clip)"/>
    <!-- Side shading overlay -->
    <rect x="3" y=${8} width="54" height=${104} fill="url(#cyl-side)" opacity="0.55" clip-path="url(#cyl-clip)"/>
    <!-- Outline sides -->
    <line x1="3"  y1=${8} x2="3"  y2=${112} stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
    <line x1="57" y1=${8} x2="57" y2=${112} stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
    <!-- Bottom ellipse (rendered above fill so it frames it) -->
    <ellipse cx="30" cy=${112} rx="27" ry=${8}
      fill="rgba(0,0,0,0.45)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
    <!-- Top cap ellipse -->
    <ellipse cx="30" cy=${8} rx="27" ry=${8}
      fill="rgba(50,60,70,0.65)" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
  </svg>`}function r(n){let r=t(n.pct),i=t(n.width),a=t(n.height),o=a-8,s=o*r/100,c=4+o-s;return e`<svg viewBox="0 0 ${i} ${a}" width=${i} height=${a}
      xmlns="http://www.w3.org/2000/svg" style="display:block">
    <rect x="2" y="2" width=${i-4} height=${a-4}
      rx="4" fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
    <rect x="4" y=${c} width=${i-8} height=${s}
      rx="3" style="fill:${n.color}"/>
  </svg>`}function i(n){let r=t(n.pct),i=t(n.width),a=t(n.height),o=(i-8)*r/100;return e`<svg viewBox="0 0 ${i} ${a}" width=${i} height=${a}
      xmlns="http://www.w3.org/2000/svg" style="display:block">
    <rect x="2" y="2" width=${i-4} height=${a-4}
      rx="4" fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
    <rect x="4" y="4" width=${o} height=${a-8}
      rx="3" style="fill:${n.color}"/>
  </svg>`}var a={cylinder:n,"bar-v":r,"bar-h":i};export{a as SHAPES};