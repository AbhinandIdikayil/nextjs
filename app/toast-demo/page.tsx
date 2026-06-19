"use client";

import React from "react";
import { useToast } from "@/components/ui/toaster";

export default function ToastDemoPage() {
  const { addToast } = useToast();

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 p-6 flex flex-col items-center justify-center min-h-screen font-sans">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xl p-8 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
          Toast Notification Playground
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
          Click any button below to trigger a floating toast notification in the bottom-right corner.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => addToast("Operation completed successfully!", "success")}
            className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm transition-all cursor-pointer"
          >
            Success Toast
          </button>
          <button
            onClick={() => addToast("Something went wrong.", "error")}
            className="px-4 py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl text-sm transition-all cursor-pointer"
          >
            Error Toast
          </button>
          <button
            onClick={() => addToast("Warning: check your configurations.", "warning")}
            className="px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-sm transition-all cursor-pointer"
          >
            Warning Toast
          </button>
          <button
            onClick={() => addToast("Did you know? Next.js is awesome.", "info")}
            className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl text-sm transition-all cursor-pointer"
          >
            Info Toast
          </button>
        </div>

        <div className="text-left border-t border-zinc-100 dark:border-zinc-800 pt-6">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Simple Code Usage
          </h3>
          <pre className="p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-xl text-[11px] font-mono text-zinc-700 dark:text-zinc-300 overflow-x-auto">
{`import { useToast } from "@/components/ui/toaster";

function Page() {
  const { addToast } = useToast();

  return (
    <button onClick={() => addToast("Saved!", "success")}>
      Save
    </button>
  );
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}
