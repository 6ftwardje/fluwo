import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-medium">Navigate</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/apply" className="transition-opacity hover:opacity-70">
                  Apply
                </Link>
              </li>
              <li>
                <Link href="/#criteria" className="transition-opacity hover:opacity-70">
                  Criteria
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition-opacity hover:opacity-70">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-medium">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/legal" className="transition-opacity hover:opacity-70">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/legal" className="transition-opacity hover:opacity-70">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} FLUWO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

