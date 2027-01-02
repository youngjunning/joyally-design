"use client"

import * as React from "react"

const DirectionContext = React.createContext<"ltr" | "rtl">("ltr")

function DirectionProvider({ dir, direction, children }: { dir?: "ltr" | "rtl"; direction?: "ltr" | "rtl"; children: React.ReactNode }) {
  return <DirectionContext.Provider value={direction ?? dir ?? "ltr"}>{children}</DirectionContext.Provider>
}

const useDirection = () => React.useContext(DirectionContext)

export { DirectionProvider, useDirection }
