import { AppLayout } from "@/shared/components/layout/AppLayout"
import { useMonth } from "@/shared/context/MonthContext"
import { SummaryCards } from "@/features/dashboard/components/SummaryCards"
import { BudgetProgress } from "@/features/dashboard/components/BudgetProgress"
import { ExpensePieChart } from "@/features/dashboard/components/ExpensePieChart"
import { MonthlyBarChart } from "@/features/dashboard/components/MonthlyBarChart"
import { useDashboard } from "@/features/dashboard/hooks/useDashboard"

export function Dashboard() {
  const { month, year } = useMonth()
  const { summary, categoryChartData, monthlyChartData } = useDashboard(month, year)

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-6">
        <SummaryCards summary={summary} />

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <BudgetProgress summary={summary} />
          </div>
          <div className="lg:col-span-2">
            <ExpensePieChart data={categoryChartData} />
          </div>
        </div>

        <MonthlyBarChart data={monthlyChartData} />
      </div>
    </AppLayout>
  )
}
