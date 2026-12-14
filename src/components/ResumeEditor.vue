<template>
  <section
    ref="container"
    class="resumeEditor"
    :class="{ htmlMode: enableHtml }"
    aria-label="个人介绍"
    tabindex="0"
  >
    <div v-if="enableHtml" ref="htmlContainer"></div>
    <pre v-else>{{ markdown }}</pre>
  </section>
</template>

<script setup>
import { nextTick, ref, watch } from 'vue'
import { marked } from 'marked'
import { renderSafeHtml } from '../utils/safeHtml'

const props = defineProps({
  markdown: {
    type: String,
    required: true,
  },
  enableHtml: {
    type: Boolean,
    default: false,
  },
})

const container = ref(null)
const htmlContainer = ref(null)
let renderId = 0

watch(
  () => props.markdown,
  (value, previous) => {
    if (props.enableHtml) {
      return
    }

    if (
      value.length > previous.length &&
      value.slice(previous.length).includes('\n')
    ) {
      nextTick(scrollToBottom)
    }
  },
)

watch(
  [() => props.enableHtml, () => props.markdown],
  async ([enabled]) => {
    if (!enabled) {
      return
    }

    const currentRender = ++renderId
    await nextTick()

    let html
    try {
      html = marked.parse(props.markdown)
    } catch (error) {
      console.error(error)
      html = '<p>内容渲染失败，请刷新页面重试。</p>'
    }

    if (currentRender !== renderId || !htmlContainer.value) {
      return
    }

    await renderSafeHtml(htmlContainer.value, html)

    if (container.value) {
      container.value.scrollTop = 0
    }
  },
  { flush: 'post' },
)

function scrollToBottom() {
  if (container.value) {
    container.value.scrollTop = container.value.scrollHeight
  }
}
</script>

<style scoped>
.htmlMode {
  animation: flip 2s;
}

@keyframes flip {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
