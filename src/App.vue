<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import ThemeToggle from './components/ThemeToggle.vue'
import KPICard from './components/KPICard.vue'
import LineChart from './components/LineChart.vue'
import YearCard from './components/YearCard.vue'
import BarChart from './components/BarChart.vue'
import type { TimeRange } from './types'

const kpis = [
  { title: '总访问量', value: 128456, prefix: '', suffix: '', trend: 'up' as const, trendValue: '+12.5%' },
  { title: '活跃用户', value: 45892, prefix: '', suffix: '', trend: 'up' as const, trendValue: '+8.2%' },
  { title: '总收入', value: 856740, prefix: '¥', suffix: '', trend: 'up' as const, trendValue: '+15.3%' },
  { title: '转化率', value: 3.87, prefix: '', suffix: '%', trend: 'down' as const, trendValue: '-2.1%' }
]

const lineChartData = ref({
  labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  values: [12000, 15000, 18000, 22000, 19000, 25000, 28000, 32000, 30000, 35000, 38000, 42000]
})

const updateLineChartData = () => {
  lineChartData.value.values = lineChartData.value.values.map(
    () => Math.floor(Math.random() * 30000) + 10000
  )
}

const intervalId = setInterval(updateLineChartData, 3000)

onUnmounted(() => {
  clearInterval(intervalId)
})

const yearCards = [
  { year: '2024', title: '用户增长爆发', description: '全年新增用户突破50万，同比增长180%，成为行业增速最快的平台。', icon: '🚀' },
  { year: '2025', title: '营收突破亿级', description: '完成A轮融资5000万美元，年营收达到1.2亿元，实现盈亏平衡。', icon: '💰' },
  { year: '2026', title: '全球化布局', description: '拓展海外市场，覆盖20+国家和地区，海外用户占比超过30%。', icon: '🌍' }
]

const weekData = {
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  values: [12000, 15000, 18000, 22000, 19000, 25000, 28000]
}

const monthData = {
  labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
  values: [45000, 52000, 48000, 61000, 55000, 67000]
}

const yearData = {
  labels: ['2022', '2023', '2024', '2025', '2026'],
  values: [120000, 180000, 350000, 520000, 780000]
}

const currentBarData = ref(monthData)

const handleRangeChange = (range: TimeRange) => {
  switch (range) {
    case 'week':
      currentBarData.value = weekData
      break
    case 'month':
      currentBarData.value = monthData
      break
    case 'year':
      currentBarData.value = yearData
      break
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 dark:bg-dark-bg transition-colors duration-300">
    <ThemeToggle />
    
    <main class="container mx-auto px-3 sm:px-4 py-6 sm:py-8 max-w-7xl">
      <header class="text-center mb-8 sm:mb-12">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
          Insight 2026
        </h1>
        <p class="text-base sm:text-lg text-gray-600 dark:text-gray-400">
          数据可视化仪表盘
        </p>
      </header>

      <section class="mb-8 sm:mb-16">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">核心指标</h2>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <KPICard
            v-for="(kpi, index) in kpis"
            :key="kpi.title"
            v-bind="kpi"
            :delay="index * 100"
          />
        </div>
      </section>

      <section class="mb-8 sm:mb-16">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">访问趋势</h2>
        <div class="bg-white dark:bg-dark-card rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 dark:border-dark-border">
          <div class="h-48 sm:h-64 md:h-80">
            <LineChart :data="lineChartData" />
          </div>
        </div>
      </section>

      <section class="mb-8 sm:mb-16">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">年度回顾</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <YearCard
            v-for="(card, index) in yearCards"
            :key="card.year"
            v-bind="card"
            :delay="index * 150"
          />
        </div>
      </section>

      <section class="mb-8 sm:mb-16">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">销售数据</h2>
        <div class="bg-white dark:bg-dark-card rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 dark:border-dark-border">
          <BarChart :data="currentBarData" @range-change="handleRangeChange" />
        </div>
      </section>
    </main>

    <footer class="text-center py-8 text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-dark-border">
      <p>&copy; 2026 Insight. All rights reserved.</p>
    </footer>
  </div>
</template>
