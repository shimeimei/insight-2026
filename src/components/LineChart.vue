<script setup lang="ts">
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { useTheme } from '../composables/useTheme'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const { isDark } = useTheme()

const props = defineProps<{
  data: {
    labels: string[]
    values: number[]
  }
}>()

const chartData = computed(() => ({
  labels: props.data.labels,
  datasets: [
    {
      label: '访问量',
      data: props.data.values,
      borderColor: '#3b82f6',
      backgroundColor: isDark.value ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.2)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: isDark.value ? '#1e293b' : '#ffffff',
      pointBorderWidth: 2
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
</script>

<template>
  <div class="h-full w-full">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>
