import { useEffect } from "react"
import { HeadContent, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { NotFound } from "@/components/site/not-found"
import { Palette } from "@/components/site/palette"
import { count, pageItem } from "@/lib/actions"
import { THEME_SCRIPT } from "@/lib/theme"
import appCss from "../styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0d1120" },
      { title: "vnlogos" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", type: "image/svg+xml", href: "/assets/favicon.svg" },
      { rel: "apple-touch-icon", href: "/assets/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..800;1,400..800&family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

/** A page view on every page, counted once per path (vnlogos.com only). */
function PageViews() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  useEffect(() => { count("view", pageItem(pathname)) }, [pathname])
  return null
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const lang = /^\/vi(\/|$)/.test(pathname) ? "vi" : "en"
  return (
    <html lang={lang} className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <TooltipProvider delayDuration={300}>
          {children}
          <Palette />
          <Toaster position="bottom-center" />
          <PageViews />
        </TooltipProvider>
        <Scripts />
      </body>
    </html>
  )
}
