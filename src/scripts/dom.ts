export const byId = (id: string) => document.getElementById(id)!;
export const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
  Array.from(document.querySelectorAll<T>(selector));


export function link(href:string, label:string) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = label;
  return a;
}
