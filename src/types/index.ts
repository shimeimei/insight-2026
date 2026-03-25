export interface KPI {
  title: string
  value: number
  prefix?: string
  suffix?: string
  trend: 'up' | 'down' | 'neutral'
  trendValue: string
}

export interface YearCard {
  year: string
  title: string
  description: string
  icon: string
}

export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string
    fill?: boolean
  }[]
}

export type TimeRange = 'week' | 'month' | 'year'
