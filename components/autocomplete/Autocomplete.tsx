"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react'

const dummyData = [
  'banana',
  'grape',
  'apple',
  'pineapple',
]

function Autocomplete() {
  const [input, setInput] = useState('')
  const [showSuggestion, setShowSuggestion] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  const filteredItems = useMemo(() => {
    const query = input.trim().toLowerCase()

    if (!query) {
      return dummyData
    }

    return dummyData.filter((value) => value.toLowerCase().startsWith(query))
  }, [input])

  const inlineSuggestion = useMemo(() => {
    const query = input.trim().toLowerCase()

    if (!query) {
      return ''
    }

    const match = filteredItems[0]

    if (!match || !match.toLowerCase().startsWith(query)) {
      return ''
    }

    return match.slice(input.length)
  }, [filteredItems, input])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestion(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [])

  useEffect(() => {
    setActiveIndex(0)
  }, [filteredItems.length, input])

  const selectValue = (value: string) => {
    setInput(value)
    setShowSuggestion(false)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestion && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setShowSuggestion(true)
      return
    }

    if (event.key === 'Tab' && inlineSuggestion) {
      event.preventDefault()
      selectValue(`${input}${inlineSuggestion}`)
      return
    }

    if (event.key === 'Escape') {
      setShowSuggestion(false)
      return
    }

    if (!filteredItems.length) {
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) => (current + 1) % filteredItems.length)
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => (current - 1 + filteredItems.length) % filteredItems.length)
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      selectValue(filteredItems[activeIndex])
    }
  }

  const hasResults = filteredItems.length > 0

  return (
    <div ref={wrapperRef} className="w-full max-w-lg">
      <label htmlFor="fruit-search" className="mb-2 block text-sm font-medium text-slate-700">
        Search fruit
      </label>

      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="relative h-12 rounded-xl bg-slate-50">
          <div className="pointer-events-none absolute inset-0 flex items-center px-4 text-sm">
            <span className="whitespace-pre text-slate-900">{input}</span>
            {inlineSuggestion ? <span className="text-slate-400">{inlineSuggestion}</span> : null}
          </div>

          <input
            id="fruit-search"
            type="text"
            role="combobox"
            aria-expanded={showSuggestion}
            aria-controls="autocomplete-listbox"
            aria-autocomplete="list"
            onFocus={() => setShowSuggestion(true)}
            onChange={(e) => {
              setInput(e.target.value)
              setShowSuggestion(true)
            }}
            onKeyDown={handleKeyDown}
            value={input}
            placeholder="Type a fruit..."
            className="relative z-10 h-full w-full rounded-xl border border-transparent bg-transparent px-4 text-sm text-transparent caret-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-200"
          />
        </div>

        {showSuggestion && (
          <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {hasResults ? (
              <ul id="autocomplete-listbox" role="listbox" className="max-h-56 overflow-auto py-1">
                {filteredItems.map((value, ind) => {
                  const isActive = ind === activeIndex

                  return (
                    <li key={value} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(ind)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => selectValue(value)}
                        className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition ${
                          isActive ? 'bg-emerald-50 text-emerald-900' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="capitalize">{value}</span>
                        {isActive ? <span className="text-xs font-medium text-emerald-700">Selected</span> : null}
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="px-4 py-3 text-sm text-slate-500">No matches for "{input}".</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Autocomplete
