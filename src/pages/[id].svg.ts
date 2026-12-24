import terminal from '../assets/terminal.svg?raw';
import type { APIRoute } from 'astro';

// Keep the accepted pixel terminal and swap just its screen at build time.
const symbols: Record<string,string> = {
  P01: '<path d="M69 35l7 6-7 6m12 0h11"/>',
  P02: '<path d="M74 49V38l5-5h4l5 5v11m-14-7h14M68 50h26"/>',
  P04: '<path d="M67 33h28v16H67zM67 38h28M76 38v11"/><path stroke="#8ff5db" d="M80 42h10m-10 3h7"/>',
  P05: '<path d="M68 41h26v8H68zM81 41v8M74 41v-8h14v8"/><path stroke="#8ff5db" d="M81 33v4m-7 4v4m14-4v4"/>',
  P06: '<path d="M75 46V35l15-3v12M75 39l15-3"/><path fill="#8ff5db" d="M69 45h5v4h-5zm15-2h5v4h-5z"/>',
  P07A: '<path d="M67 33h18v10H74l-4 4v-4h-3z"/><path stroke="#8ff5db" d="M89 38h6v10h-3v3l-4-3H78m-6-10h8"/>',
  P07B: '<path fill="#97f6d9" stroke="#403178" d="M69 32h6v6h-6zm6 0h6v6h-6zm6 0h6v6h-6zm-6 6h6v6h-6z"/><path d="M66 45v5h29v-5m-12 5v-5h6v-6h6"/>',
  P08B: '<path d="M68 48V33h10l3 3h13v12z"/><path stroke="#8ff5db" d="M68 40h26"/>',
  P09: '<path d="M70 42l11-9 11 9-11 7zM70 42h22"/><path stroke="#8ff5db" d="M68 40h4v4h-4zm11-9h4v4h-4zm11 9h4v4h-4zm-11 7h4v4h-4z"/>',
  P10: '<path d="M68 32h26v14H81l-6 5v-5h-7z"/><path stroke="#8ff5db" d="M73 37h16m-16 4h11"/>',
};
export function getStaticPaths() {
  return ['ascii-terminal', ...Object.keys(symbols)].map(id=>({params:{id}}));
}
export const GET: APIRoute = ({ params }) => {
  const svg = params.id === 'ascii-terminal' ? terminal : terminal
    .replace(/<title>.*?<\/title>/,'<title>Project terminal</title>')
    .replace(/<!-- Screen -->[\s\S]*?<!-- End screen -->/,
      '<g fill="none" stroke="#fff9ff" stroke-width="2">'+symbols[params.id!]+'</g>');
  return new Response(svg, { headers:{ 'Content-Type':'image/svg+xml' } });
};
