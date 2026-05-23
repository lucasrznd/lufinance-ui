import { ChevronLeft, ChevronRight, Menu, Moon, Monitor, PanelLeft, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sidebar } from "./Sidebar"
import { useMonth } from "@/shared/context/MonthContext"
import { useTheme } from "@/shared/context/ThemeContext"
import { useSidebar } from "@/shared/context/SidebarContext"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

interface HeaderProps {
  title: string
}

export function Header({ title }: HeaderProps) {
  const { month, year, setMonth, setYear } = useMonth()
  const { theme, setTheme } = useTheme()
  const { collapsed, toggleCollapsed } = useSidebar()

  function prevMonth() {
    if (month === 1) {
      setMonth(12)
      setYear(year - 1)
    } else {
      setMonth(month - 1)
    }
  }

  function nextMonth() {
    if (month === 12) {
      setMonth(1)
      setYear(year + 1)
    } else {
      setMonth(month + 1)
    }
  }

  const label = format(new Date(year, month - 1, 1), "MMMM yyyy", { locale: ptBR })

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
      <div className="flex items-center gap-2">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Abrir menu">
              <Menu className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-60 p-0">
            <Sidebar />
          </SheetContent>
        </Sheet>

        {/* Desktop sidebar collapse */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden md:flex"
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expandir sidebar" : "Recolher sidebar"}
        >
          <PanelLeft className="size-4" />
        </Button>

        <h1 className="text-sm font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        {/* Month selector */}
        <Button variant="ghost" size="icon-sm" onClick={prevMonth} aria-label="Mês anterior">
          <ChevronLeft className="size-4" />
        </Button>
        <span className="min-w-32 text-center text-sm capitalize text-muted-foreground">
          {label}
        </span>
        <Button variant="ghost" size="icon-sm" onClick={nextMonth} aria-label="Próximo mês">
          <ChevronRight className="size-4" />
        </Button>

        {/* Theme toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Alterar tema" className="ml-1 relative">
              <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              <Sun className="size-4" />
              <span>Claro</span>
              {theme === "light" && <span className="ml-auto text-xs text-muted-foreground">✓</span>}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              <Moon className="size-4" />
              <span>Escuro</span>
              {theme === "dark" && <span className="ml-auto text-xs text-muted-foreground">✓</span>}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              <Monitor className="size-4" />
              <span>Sistema</span>
              {theme === "system" && <span className="ml-auto text-xs text-muted-foreground">✓</span>}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
