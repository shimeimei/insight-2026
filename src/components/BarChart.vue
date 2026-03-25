<script setup lang="ts">
import { ref, computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { useTheme } from '../composables/useTheme'
import type { TimeRange } from '../types'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const { isDark } = useTheme()

const props = defineProps<{
  data: {
    labels: string[]
    values: number[]
  }
}>()

const timeRange = ref<TimeRange>('month')

const timeRanges: { value: TimeRange; label: string }[] = [
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
  { value: 'year', label: '年' }
]

const chartData = computed(() => ({
  labels: props.data.labels,
  datasets: [
    {
      label: '销售额',
      data: props.data.values,
      backgroundColor: isDark.value 
        ? ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444']
        : ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'],
      borderRadius: 8,
      borderSkipped: false
    }
  ]
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: isDark.value ? '#1e293b' : '#ffffff',
      titleColor: isDark.value ? '#ffffff' : '#1f2937',
      bodyColor: isDark.value ? '#94a3b8' : '#6b7280',
      borderColor: isDark.value ? '#334155' : '#e5e7eb',
      borderWidth: 1,
      padding: 12,
      displayColors: false
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: isDark.value ? '#94a3b8' : '#6b7280'
      }
    },
    y: {
      grid: {
        color: isDark.value ? '#334155' : '#e5e7eb'
      },
      ticks: {
        color: isDark.value ? '#94a3b8' : '#6b7280'
      }
    }
  }
}))

const emit = defineEmits<{
  (e: 'rangeChange', range: TimeRange): void
}>()

const selectRange = (range: TimeRange) => {
  timeRange.value = range
  emit('rangeChange', range)
}
</script>

<template>
  <div class="h-full w-full flex flex-col">
    <div class="flex justify-end mb-3 sm:mb-4">
      <div class="flex gap-1 bg-gray-100 dark:bg-dark-border rounded-lg p-1">
        <button
          v-for="range in timeRanges"
          :key="range.value"
          @click="selectRange(range.value)"
          class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200"
          :class="timeRange === range.value 
            ? 'bg-white dark:bg-dark-card text-primary-600 dark:text-primary-400 shadow-sm' 
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'"
        >
          {{ range.label }}
        </button>
      </div>
    </div>
    <div class="h-48 sm:h-64 md:h-80 min-h-0">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>
