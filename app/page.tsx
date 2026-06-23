'use client'

import Autocomplete from "@/components/autocomplete/Autocomplete"
import Debounce from "@/components/debounce/Debounce"
import DebounceApi from "@/components/debounce/DebounceApi"
import Drag from "@/components/drag/Drag"
import RateStar from "@/components/star/RateStar"
import { useToast } from "@/components/ui/toaster-v2/ToastV2"

export default function Home() {
  const toast = useToast()

  const onClick = () => {
    toast.addToast({ title: 'hai', position: 'top-center' })
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_30%),radial-gradient(circle_at_right,_rgba(59,130,246,0.14),_transparent_24%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-900">
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="grid gap-10 px-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-10">
            <div className="flex flex-col justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                  Interactive UI playground
                </div>
                <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  A polished workspace for testing UI patterns in one place.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  The page now reads like a small product shell instead of a starter template, with a stronger hierarchy,
                  softer surfaces, and better spacing for each demo component.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  onClick={onClick}
                >
                  Trigger toast
                </button>
                <a
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  href="#showcase"
                >
                  Jump to demos
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-lg">
                <p className="text-sm text-slate-300">Focus</p>
                <p className="mt-3 text-3xl font-semibold">UI clarity</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Each component is framed like a product card so the page feels deliberate.
                </p>
              </div>
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 shadow-lg">
                <p className="text-sm text-emerald-700">Accent</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">Soft motion</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The gradient background and glass panels add depth without getting noisy.
                </p>
              </div>

            </div>
          </div>
        </section>

        <section id="showcase" className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Feedback</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">Toast interaction</h2>
              </div>
              <button
                className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
                onClick={onClick}
              >
                Show toast
              </button>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
              A clean primary action gives the page a clear place to test the notification system.
            </p>
          </article>

          <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700">Utilities</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">Rate, debounce, and async demos</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              These controls are grouped into a calmer panel so they read as part of the same system instead of isolated widgets.
            </p>
          </article>

          <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">Rating</p>
            <div className="mt-4">
              <RateStar />
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Debounce</p>
            <div className="mt-4 space-y-6">
              <Debounce />
              <DebounceApi />
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Autocomplete</p>
            <div className="mt-4 space-y-6">
              <Autocomplete />
            </div>
          </article>


        </section>
        <article className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Autocomplete</p>
          <div className="mt-4 space-y-6">
            <Drag />
          </div>
        </article>
      </main>
    </div>
  )
}
