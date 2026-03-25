import { ref, onMounted, onUnmounted, type Ref } from 'vue'

export function useIntersectionObserver(
  elementRef: Ref<HTMLElement | null>,
  options = { threshold: 0.1 }
) {
  const isVisible = ref(false)

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer?.disconnect()
        }
      })
    }, options)

    if (elementRef.value) {
      observer.observe(elementRef.value)
    }
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { isVisible }
}
