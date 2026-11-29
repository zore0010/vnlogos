// Hero: the headline and search on the left, a Đông Sơn drum face with two orbits of brand tiles on
// the right.
import { useState, type FormEvent } from "react"
import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { PmInstall } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { ALL, banks, brandById, brands, dishes, lines, type Brand } from "@/lib/data"
import { useT } from "@/lib/i18n"

// Mặt trống đồng: a Đông Sơn drum face (14-point star, ring bands), in currentColor.
function drum() {
  const C = 300
  const P = (r: number, deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)].map((v) => +v.toFixed(2)) }
  const ring = (r: number, o = 0.5, w = 1) => `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}"/>`
  let s = `<defs><radialGradient id="hm-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="currentColor" stop-opacity=".3"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`
  s += `<circle cx="${C}" cy="${C}" r="140" fill="url(#hm-sun)"/>`
  // 14-point star with hatched wedges between the rays.
  const star: string[] = []
  for (let i = 0; i < 28; i++) star.push(P(i % 2 ? 24 : 88, i * (360 / 28)).join(","))
  s += `<polygon points="${star.join(" ")}" fill="currentColor" opacity=".92"/>`
  for (let i = 0; i < 14; i++) {
    const mid = i * (360 / 14) + 360 / 28
    for (const r of [44, 56, 68]) { const [a, b] = [P(r, mid - 4), P(r, mid + 4)]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1.2" opacity=".55"/>` }
  }
  s += `<circle cx="${C}" cy="${C}" r="9" fill="var(--background)"/>` + ring(98, 0.6)
  // Band: lozenges.
  for (let d = 0; d < 360; d += 15) { const [x, y] = P(110, d); s += `<rect x="${(x - 3.2).toFixed(2)}" y="${(y - 3.2).toFixed(2)}" width="6.4" height="6.4" transform="rotate(${d + 45} ${x} ${y})" fill="currentColor" opacity=".55"/>` }
  s += ring(122, 0.55)
  s += ring(182, 0.4)
  // Band: comb ticks.
  for (let d = 0; d < 360; d += 3) { const [a, b] = [P(186, d), P(200, d)]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="1" opacity=".45"/>` }
  s += ring(204, 0.5)
  s += ring(262, 0.4)
  // Band: tangent circles with a dot.
  for (let d = 0; d < 360; d += 9) { const [x, y] = P(276, d); s += `<circle cx="${x}" cy="${y}" r="5.6" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/><circle cx="${x}" cy="${y}" r="1.6" fill="currentColor" opacity=".6"/>` }
  s += ring(290, 0.45) + ring(297, 0.3)
  return s
}
const DRUM = drum()

const pick = (ids: string[]) => ids.map((id) => brandById.get(id)).filter((b): b is Brand => !!b)
const INNER = pick(["highlands", "gs25", "grab", "phuc-long", "shopee", "banh-mi-huynh-hoa"])
const OUTER = pick(["pho-thin", "circle-k", "the-coffee-house", "vietnam-airlines", "katinat", "be", "winmart", "pizza-4ps", "cgv", "petrolimex", "mixue", "lotteria"])
if (OUTER.length < 10) for (const b of brands) if (OUTER.length < 12 && !OUTER.includes(b) && !INNER.includes(b)) OUTER.push(b)

// Searches people actually make: a quick way in for someone who does not know what to type.
const SUGGESTIONS = ["highlands", "phở", "Vietcombank", "cà phê"]

function Orbit({ list, r, outer }: { list: Brand[]; r: number; outer?: boolean }) {
  return (
    <div className={outer ? "hm-orbit hm-o2" : "hm-orbit"}>
      {list.map((b, i) => {
        const a = (i / list.length) * 2 * Math.PI - Math.PI / 2
        const x = (50 + (r * Math.cos(a)) / 6).toFixed(2), y = (50 + (r * Math.sin(a)) / 6).toFixed(2)
        return (
          <SiteLink key={b.id} to={`logo/${b.id}/`} tabIndex={-1} className="hm-t" style={{ left: `${x}%`, top: `${y}%` }} title={b.name}>
            <img src={`/thumbs/brands/${b.id}.png`} alt={b.name} width={52} height={52} style={{ background: b.background }} />
          </SiteLink>
        )
      })}
    </div>
  )
}

export function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const t = useT()
  const [q, setQ] = useState("")
  const submit = (e: FormEvent) => { e.preventDefault(); onSearch(q) }
  const pickSuggestion = (s: string) => { setQ(s); onSearch(s) }
  return (
    <section aria-labelledby="hero-title" className="hm-hero relative grid items-center gap-10 overflow-hidden border-b px-5 pt-12 pb-12 sm:px-8 md:min-h-[640px] md:grid-cols-[1.1fr_1fr] md:gap-12 md:pt-16 md:pr-12 md:pb-14 md:pl-14">
      <div className="hm-enter relative z-[1] min-w-0">
        <h1 id="hero-title" className="display text-[42px] sm:text-[58px] md:text-[clamp(42px,4.9vw,64px)]">
          {t("Vietnamese logos and icons, ready for your app", "Logo và icon Việt Nam, sẵn sàng cho app của bạn")}
        </h1>
        <p className="mt-5 text-lg font-medium text-foreground/90">
          {t("Brands, food, cafés, banks and places", "Thương hiệu, quán ăn, cà phê, ngân hàng, địa danh")}
        </p>
        <p className="mt-3 max-w-[36em] text-[15.5px] leading-relaxed text-pretty text-muted-foreground">
          {t(`${brands.length} brands, from street stalls and cafés to shops, airlines and apps, plus ${banks.length} banks, ${dishes.length} hand-drawn dishes and ${lines.length} line icons of places across the country. Download a file, restyle a dish or line icon in Logo Studio, or add a React component with one command.`,
            `${brands.length} thương hiệu, từ xe đồ ăn đường phố, quán cà phê đến cửa hàng, hãng bay và ứng dụng, cùng ${banks.length} ngân hàng, ${dishes.length} món ăn vẽ tay và ${lines.length} line icon địa danh khắp cả nước. Tải file về, chỉnh món ăn hay line icon trong Logo Studio, hoặc thêm component React bằng một lệnh.`)}
        </p>

        <form role="search" action="#logos" id="hero-find" onSubmit={submit} className="mt-7 w-full max-w-[500px]">
          <label className="sr-only" htmlFor="hero-q">{t("Search logos", "Tìm logo")}</label>
          <InputGroup className="h-13 rounded-xl bg-card pr-1.5 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-ring/20">
            <InputGroupAddon><SearchIcon className="size-[17px]" /></InputGroupAddon>
            <InputGroupInput
              id="hero-q" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={t("Search a brand, dish or bank", "Tìm thương hiệu, món ăn, ngân hàng")} autoComplete="off" spellCheck={false} className="text-[15px]"
            />
            <Button type="submit" className="h-10 rounded-lg px-4 text-sm font-semibold">{t("Search", "Tìm")}</Button>
          </InputGroup>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-muted-foreground">
          <span className="mr-1">{t("Try", "Thử")}</span>
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => pickSuggestion(s)}
              className="rounded-md px-2 py-1 text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary">
              {s}
            </button>
          ))}
        </div>

        <div className="mt-9 max-w-[500px]">
          <p id="install-label" className="mb-2 text-sm font-medium text-muted-foreground">{t("Install vnlogos", "Cài vnlogos")}</p>
          <div role="group" aria-labelledby="install-label"><PmInstall className="rounded-xl" /></div>
          <p className="mt-2.5 text-sm text-muted-foreground">{t(`${ALL} logos and icons, MIT licensed, free to use.`, `${ALL} logo và icon, giấy phép MIT, dùng miễn phí.`)}</p>
        </div>
      </div>

      <div className="hm-drum relative aspect-square w-full max-w-[420px] justify-self-center text-primary md:max-w-[540px]" aria-hidden="true">
        <svg className="hm-drum-svg" viewBox="0 0 600 600" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} />
        <Orbit list={INNER} r={150} />
        <Orbit list={OUTER.slice(0, 12)} r={233} outer />
      </div>
    </section>
  )
}
