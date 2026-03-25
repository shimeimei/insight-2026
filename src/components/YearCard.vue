<script setup lang="ts">
import { ref, onMounted } from 'vue'

defineProps<{
  year: string
  title: string
  description: string
  icon: string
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
    class="bg-white dark:bg-dark-card rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-lg border border-gray-100 dark:border-dark-border transition-all duration-700"
    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'"
    :style="{ transitionDelay: `${delay || 0}ms` }"
  >
    <div class="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
      <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-2xl sm:text-3xl">
        {{ icon }}
      </div>
      <div>
        <div class="text-3xl sm:text-4xl font-bold text-primary-600 dark:text-primary-400">{{ year }}</div>
        <div class="text-xs sm:text-sm text-gray-500 dark:text-gray-400">年度</div>
      </div>
    </div>
    <h3 class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">{{ title }}</h3>
    <p class="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">{{ description }}</p>
  </div>
</template>
