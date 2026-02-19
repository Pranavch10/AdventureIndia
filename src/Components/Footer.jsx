import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-12 bg-linear-to-r from-green-700 via-green-600 to-emerald-700 text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold tracking-wide">AdventureIndia</h2>
            <p className="mt-3 text-sm text-emerald-100">
              Curated Himalayan adventures, wildlife escapes, and cultural journeys with trusted
              local guides.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs uppercase tracking-wider text-emerald-100">
              <span className="rounded-full bg-white/10 px-3 py-1">Since 2009</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Trusted Guides</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Eco-friendly</span>
            </div>
          </div>

          <div className="grid gap-3 text-sm">
            <h3 className="text-lg font-semibold">Quick links</h3>
            <NavLink className="text-emerald-100 hover:text-white" to="/treks">
              Popular Treks
            </NavLink>
            <NavLink className="text-emerald-100 hover:text-white" to="/adventure-sports">
              Adventure Sports
            </NavLink>
            <NavLink className="text-emerald-100 hover:text-white" to="/wildlife-tours">
              Wildlife Tours
            </NavLink>
            <NavLink className="text-emerald-100 hover:text-white" to="/spiritual-tours">
              Spiritual Tours
            </NavLink>
            <NavLink className="text-emerald-100 hover:text-white" to="/our-story">
              Our Story
            </NavLink>
          </div>

          <div className="grid gap-4 text-sm">
            <h3 className="text-lg font-semibold">Plan your trip</h3>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-emerald-100">Talk to our trek advisors</p>
              <p className="mt-2 text-base font-semibold">+91 98765 43210</p>
              <p className="text-emerald-100">hello@adventureindia.com</p>
              <button
                className="mt-4 w-full rounded-md bg-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-white"
                type="button"
              >
                Request a callback
              </button>
            </div>
            <p className="text-emerald-100">
              Open daily • 9:00 AM - 7:00 PM IST
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-6 text-xs text-emerald-100 md:flex-row md:items-center">
          <p>© 2026 AdventureIndia. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white">Privacy Policy</span>
            <span className="hover:text-white">Terms of Service</span>
            <span className="hover:text-white">Safety Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
