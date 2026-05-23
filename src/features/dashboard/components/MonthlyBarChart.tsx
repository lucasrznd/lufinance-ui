import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/shared/utils/currency"
import type { MonthlyChartData } from "../types/dashboard.type"

interface MonthlyBarChartProps {
  data: MonthlyChartData[]
}

function formatTooltipValue(value: unknown) {
  const rawValue = Array.isArray(value) ? value[0] : value
  return formatCurrency(Number(rawValue ?? 0))
}

export function MonthlyBarChart({ data }: MonthlyBarChartProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Evolução dos Últimos 6 Meses
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) =>
                v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)
              }
            />
            <Tooltip
              formatter={formatTooltipValue}
              contentStyle={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend
              iconSize={10}
              iconType="circle"
              formatter={(value) => (
                <span style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>
                  {value === "despesas" ? "Despesas" : "Disponível"}
                </span>
              )}
            />
            <Bar dataKey="despesas" fill="#ef4444" radius={[4, 4, 0, 0]} />
            <Bar dataKey="disponivel" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
