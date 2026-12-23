// 追蹤目前捲動到哪一個區塊，用來標示目錄的所在類別
import { ref, onMounted, onUnmounted } from 'vue'

export function useActiveSection(ids) {
  const activeId = ref(ids[0])
  let observer

  onMounted(() => {
    // 只看畫面上方約三分之一處的一條線，避免同時有多個區塊符合
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting)
        if (entry) activeId.value = entry.target.id
      },
      { rootMargin: '-30% 0px -69% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })

  onUnmounted(() => observer?.disconnect())

  return activeId
}
