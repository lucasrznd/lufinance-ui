import { createBrowserRouter } from "react-router-dom"
import { Dashboard } from "@/pages/Dashboard"
import { Salary } from "@/pages/Salary"
import { Reserves } from "@/pages/Reserves"
import { Expenses } from "@/pages/Expenses"

export const router = createBrowserRouter([
  { path: "/", element: <Dashboard /> },
  { path: "/salary", element: <Salary /> },
  { path: "/reserves", element: <Reserves /> },
  { path: "/expenses", element: <Expenses /> },
])
