import { RouterProvider } from "react-router-dom"
import { router } from "./router"
import { ThemeProvider } from "./shared/context/ThemeContext"
import { SidebarProvider } from "./shared/context/SidebarContext"
import { MonthProvider } from "./shared/context/MonthContext"

export default function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <MonthProvider>
          <RouterProvider router={router} />
        </MonthProvider>
      </SidebarProvider>
    </ThemeProvider>
  )
}
