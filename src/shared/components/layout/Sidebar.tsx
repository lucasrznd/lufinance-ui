import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  Wallet,
  PiggyBank,
  Receipt,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useSidebar } from "@/shared/context/SidebarContext"

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/salary", label: "Salário", icon: Wallet },
  { to: "/reserves", label: "Reservas", icon: PiggyBank },
  { to: "/expenses", label: "Despesas", icon: Receipt },
]

export function Sidebar() {
  const { collapsed } = useSidebar()

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border bg-sidebar py-4 transition-all duration-200",
        collapsed ? "w-16 px-2" : "w-60 px-3"
      )}
    >
      <div
        className={cn(
          "mb-6 flex items-center gap-2 px-2",
          collapsed && "justify-center px-0"
        )}
      >
        <TrendingUp className="size-5 shrink-0 text-emerald-500" />
        {!collapsed && (
          <span className="text-base font-semibold text-sidebar-foreground">
            LuFinance
          </span>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                "flex items-center rounded-md text-sm font-medium transition-colors",
                collapsed
                  ? "justify-center p-2"
                  : "gap-3 px-3 py-2",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )
            }
          >
            <Icon className="size-4 shrink-0" />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
