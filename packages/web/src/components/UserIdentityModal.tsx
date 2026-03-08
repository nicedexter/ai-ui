"use client"

import { useState } from "react"
import { useUIStore } from "@/stores/ui-store"

export function UserIdentityModal() {
  const { userIdentity, setUserIdentity } = useUIStore()
  const [name, setName] = useState("")
  const [role, setRole] = useState("")

  if (userIdentity) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setUserIdentity({
      name: name.trim() || "Anonymous",
      role: role.trim() || "user",
    })
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Welcome to Page Builder
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Tell the agent who you are so it can tailor widget suggestions.
        </p>
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoFocus
              className="mt-1 w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Role
            </label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. researcher, analyst, developer"
              className="mt-1 w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Get Started
          </button>
          <button
            type="button"
            onClick={() => setUserIdentity({ name: "Anonymous", role: "user" })}
            className="w-full text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
          >
            Skip
          </button>
        </form>
      </div>
    </div>
  )
}
