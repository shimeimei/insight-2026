<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AnimatedNumber from './AnimatedNumber.vue'

defineProps<{
  title: string
  value: number
  prefix?: string
  suffix?: string
  trend: 'up' | 'down' | 'neutral'
  trendValue: string
  delay?: number
}>()

const cardRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.disconnect()
      }
    })
  }, { threshold: 0.2 })

  if (cardRef.value) {
    observer.observe(cardRef.value)
  }
})
</script>

<template>
  <div
    ref="cardRef"
    class="bg-white dark:bg-dark-card rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 dark:border-dark-border transition-all duration-500"
    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    :style="{ transitionDelay: `${delay || 0}ms` }"
  >
    <div class="flex items-center justify-between mb-2 sm:mb-4">
      <h3 class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">{{ title }}</h3>
      <div
        class="flex items-center gap-1 text-xs sm:text-sm font-medium"
        :class="trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-400'"
      >
        <svg
          v-if="trend === 'up'"
          class="w-3 h-3 sm:w-4 sm:h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
        <svg
          v-else-if="trend === 'down'"
          class="w-3 h-3 sm:w-4 sm:h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
        <span class="hidden xs:inline">{{ trendValue }}</span>
      </div>
    </div>
    <div class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
      <AnimatedNumber :value="value" :prefix="prefix" :suffix="suffix" />
    </div>
  </div>
</template>
