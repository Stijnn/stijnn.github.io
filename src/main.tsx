import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { RouterProvider } from "react-router"
import { routes } from "@/lib/routes"
import { ThemeProvider } from "@/components/theme.provider"

import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="--theme-mode">
      <RouterProvider router={routes} />
    </ThemeProvider>
  </StrictMode>
)
