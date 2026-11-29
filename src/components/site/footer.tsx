import { GITHUB_URL } from "@/components/site/header"

const linkClass = "font-medium text-foreground underline-offset-4 hover:underline"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          Built with{" "}
          <a className={linkClass} href="https://nextjs.org">
            Next.js
          </a>
          ,{" "}
          <a className={linkClass} href="https://github.com/pacocoursey/next-themes">
            next-themes
          </a>{" "}
          and{" "}
          <a className={linkClass} href="https://ui.shadcn.com">
            shadcn/ui
          </a>
          .
        </p>
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
          <a className="underline-offset-4 hover:underline" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            Source on GitHub
          </a>
          <p>
            Made with{" "}
            <span role="img" aria-label="love">
              ❤️
            </span>{" "}
            by{" "}
            <a className={linkClass} href="https://andrewhicks.us" target="_blank" rel="noopener">
              Andrew Hicks
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
