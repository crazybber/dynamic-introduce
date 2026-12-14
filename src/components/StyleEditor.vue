<template>
  <section
    ref="container"
    class="styleEditor"
    aria-label="动态生成的样式代码"
    tabindex="0"
  >
    <pre class="code"><code class="language-css" v-html="highlightedCode"></code></pre>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Prism from 'prismjs'

const props = defineProps({
  code: {
    type: String,
    required: true,
  },
})

const container = ref(null)
let styleElement

const highlightedCode = computed(() =>
  Prism.highlight(props.code, Prism.languages.css, 'css'),
)

onMounted(() => {
  styleElement = document.createElement('style')
  styleElement.dataset.dynamicIntro = ''
  document.head.append(styleElement)
  styleElement.textContent = props.code
})

onBeforeUnmount(() => {
  styleElement?.remove()
})

watch(
  () => props.code,
  (value, previous) => {
    if (styleElement) {
      styleElement.textContent = value
    }

    if (
      value.length > previous.length &&
      value.slice(previous.length).includes('\n')
    ) {
      nextTick(scrollToBottom)
    }
  },
)

function scrollToBottom() {
  if (container.value) {
    container.value.scrollTop = container.value.scrollHeight
  }
}
</script>

<style scoped>
.code {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
