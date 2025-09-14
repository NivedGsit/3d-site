export function Footer() {
  return (
    <footer id="contact" className="mt-10 bg-slate-950/80">
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-gradient-to-r from-cyan-400/60 via-white/20 to-emerald-400/60"
      />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-gradient-to-tr from-cyan-400 to-emerald-400" aria-hidden="true" />
              <span className="font-semibold">TradeFlow</span>
            </div>
            <p className="mt-3 text-sm text-white/70">Professional SaaS for global trading.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white/90">Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-white">
                  Docs
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white/90">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>hello@tradeflow.app</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Market St, Suite 500</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white/90">Legal</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-xs text-white/50">
          © {new Date().getFullYear()} TradeFlow, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
