// The top bar: brand, sections, a visible search field, language, theme, and the GitHub star count.
import { useEffect, useState } from "react"
import { useRouterState } from "@tanstack/react-router"
import { MenuIcon, MoonIcon, SearchIcon, SunIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DrumMark } from "@/components/site/drum"
import { openPalette } from "@/components/site/palette"
import { SiteLink } from "@/components/site/site-link"
import { REPO, site, starText } from "@/lib/data"
import { otherLang, useLang, useT } from "@/lib/i18n"
import { setTheme, useTheme } from "@/lib/theme"
import { cn } from "@/lib/utils"

export const GitHubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
)

/** Stars from the build, brought up to date in the browser at most once per session. */
function useStars() {
  const [stars, setStars] = useState<number | null>(site.stars)
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem("vn-stars")
      if (cached !== null && !isNaN(+cached)) return setStars(+cached)
    } catch { /* none */ }
    fetch("https://api.github.com/repos/RinNguyens/vnlogos", { headers: { accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (typeof j?.stargazers_count !== "number") return
        setStars(j.stargazers_count)
        try { sessionStorage.setItem("vn-stars", String(j.stargazers_count)) } catch { /* none */ }
      })
      .catch(() => {})
  }, [])
  return stars
}

export type Section = "logos" | "icons" | "docs" | "request" | ""

export function SiteHeader() {
  const t = useT()
  const lang = useLang()
  const theme = useTheme()
  const stars = useStars()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const rest = pathname.replace(/^\/vi(?=\/|$)/, "")
  const active: Section = rest === "/" || rest.startsWith("/logo/") ? "logos" : rest.startsWith("/icons/") ? "icons" : rest.startsWith("/docs/") ? "docs" : rest.startsWith("/request/") ? "request" : ""
  const [mac, setMac] = useState(true)
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), [])
  const nav: [Section, string, string][] = [
    ["logos", "#logos", t("Logos", "Logo")],
    ["icons", "icons/", t("Icons", "Icon")],
    ["docs", "docs/", t("Docs", "Tài liệu")],
    ["request", "request/", t("Request", "Yêu cầu")],
  ]
  const searchLabel = t("Search logos", "Tìm logo")
  const link = (s: Section, to: string, label: string, cls = "") => (
    <SiteLink key={s} to={to} aria-current={active === s ? "page" : undefined}
      className={cn("rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground", cls)}>
      {label}
    </SiteLink>
  )

  return (
    <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md">
      <a href="#main" className="absolute -top-16 left-3 z-[100] rounded-lg bg-foreground px-3.5 py-2.5 text-background focus:top-3">{t("Skip to content", "Bỏ qua, tới nội dung")}</a>
      <div className="mx-auto flex h-16 max-w-[1180px] items-center gap-4 px-4 sm:gap-6 sm:px-6">
        <SiteLink to="" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[17px] font-semibold tracking-tight" aria-label={t("vnlogos home", "Trang chủ vnlogos")}>
          <DrumMark size={28} /><span>vn<span className="font-medium text-muted-foreground">logos</span></span>
        </SiteLink>

        <nav aria-label={t("Main", "Chính")} className="hidden shrink-0 items-center gap-1 lg:flex">{nav.map(([s, to, l]) => link(s, to, l))}</nav>

        {/* Search is a visible field on tablet and up: the fastest way into the library. */}
        <button type="button" onClick={() => openPalette()} aria-label={searchLabel}
          className="ml-auto hidden h-10 w-full min-w-44 max-w-sm items-center gap-2.5 rounded-lg border border-input bg-card px-3.5 text-sm text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground md:flex">
          <SearchIcon className="size-4 shrink-0" />
          <span className="truncate">{searchLabel}</span>
          <Kbd className="ml-auto hidden shrink-0 lg:inline-flex">{mac ? "⌘" : "Ctrl"}K</Kbd>
        </button>

        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => openPalette()} aria-label={searchLabel}>
            <SearchIcon />
          </Button>

          <nav aria-label={t("Language", "Ngôn ngữ")} className="hidden items-center rounded-lg border border-input p-0.5 text-xs font-semibold sm:flex">
            {(["en", "vi"] as const).map((code) => code === lang ? (
              <span key={code} aria-current="true" lang={code} className="rounded-md bg-accent px-2.5 py-1.5 text-foreground">{code.toUpperCase()}</span>
            ) : (
              <a key={code} href={otherLang(lang, pathname)} hrefLang={code} lang={code} className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground">{code.toUpperCase()}</a>
            ))}
          </nav>

          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t("Switch to light theme", "Chuyển sang nền sáng") : t("Switch to dark theme", "Chuyển sang nền tối")}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>

          <a href={REPO} aria-label={t("Star vnlogos on GitHub", "Gắn sao vnlogos trên GitHub")}
            className="gh relative hidden h-9 items-center gap-2 rounded-lg border border-input bg-card pr-3 pl-2.5 text-[13px] font-medium whitespace-nowrap transition-colors hover:border-muted-foreground xl:inline-flex">
            <GitHubIcon className="size-4" />
            <span>{t("Star", "Gắn sao")}</span>
            {stars !== null && <b className="ml-0.5 border-l border-input pl-2 font-mono text-[12px] text-primary tabular-nums" title={t("Stars on GitHub", "Số sao trên GitHub")}>{starText(stars)}</b>}
            <span className="gh-peace" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="5.9" y="1.6" width="3.6" height="12.5" rx="1.8" transform="rotate(-13 7.7 13.5)" /><rect x="11.9" y="1.2" width="3.6" height="12.9" rx="1.8" transform="rotate(13 13.7 13.5)" /><path d="M5.4 13.8c0-1.5 1.1-2.4 2.5-2.4h7.6c2.2 0 3.6 1.4 3.6 3.6v3.2c0 2.6-2 4.4-4.6 4.4H9.6c-2.4 0-4.2-1.8-4.2-4.2Z" /><path className="fold" d="M12.4 12.2c2.2-.2 3.4.5 3.4 1.7s-1.2 1.8-3.4 1.6M12.6 15.6c2.6-.2 4 .6 4 1.8" /><rect x="4.6" y="14.6" width="9.2" height="3.6" rx="1.8" transform="rotate(-10 9.2 16.4)" /></svg>
              <i>hi</i><i>hi</i>
            </span>
          </a>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label={t("Menu", "Menu")}><MenuIcon /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader><SheetTitle className="flex items-center gap-2"><DrumMark size={22} />vnlogos</SheetTitle></SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label={t("Main", "Chính")}>
                {nav.map(([s, to, l]) => link(s, to, l, "text-base"))}
                <a href={otherLang(lang, pathname)} className="rounded-lg px-3 py-2 text-base text-muted-foreground hover:bg-accent hover:text-foreground">{lang === "vi" ? "English" : "Tiếng Việt"}</a>
                <a href={REPO} className="rounded-lg px-3 py-2 text-base text-muted-foreground hover:bg-accent hover:text-foreground">GitHub{stars !== null ? ` · ${starText(stars)} ★` : ""}</a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
