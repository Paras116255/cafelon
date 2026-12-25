/** /images/tea.jpg at 640 → /images/sized/tea-640.webp, made by scripts/images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/^\/images\/(.+)\.\w+$/, `/images/sized/$1-${width}.webp`);
}
