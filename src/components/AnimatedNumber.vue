<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'

const props = defineProps<{
  value: number
  prefix?: string
  suffix?: string
  duration?: number
}>()

const displayValue = ref(0)

const animateNumber = (target: number) => {
  const start = 0
  const startTime = performance.now()
  const duration = props.duration || 2000

  const update = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easeOut = 1 - Math.pow(1 - progress, 3)
    displayValue.value = Math.floor(start + (target - start) * easeOut)

    if (progress < 1) {
      requestAnimationFrame(update)
    }
  }

  requestAnimationFrame(update)
}

onMounted(() => {
  animateNumber(props.value)
})

watch(() => props.value, (newValue) => {
  animateNumber(newValue)
})
</script>

<template>
  <span class="tabular-nums">
    {{ prefix }}{{ displayValue.toLocaleString() }}{{ suffix }}
  </span>
</template>
