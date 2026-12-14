<template>
  <main class="app">
    <StyleEditor :code="currentStyle" />
    <ResumeEditor
      :markdown="currentMarkdown"
      :enable-html="enableHtml"
    />
  </main>
</template>

<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import StyleEditor from './components/StyleEditor.vue'
import ResumeEditor from './components/ResumeEditor.vue'
import './assets/reset.css'

const props = defineProps({
  quick: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const currentStyle = ref('')
const currentMarkdown = ref('')
const fullMarkdown = ref('')
const enableHtml = ref(false)

const fullStyle = [
  `/*
 * Hello:I am Arch.run
 * I am good at tracing New Technology
 * Supported by: vue3.5+/vite8+/modern browsers
 * I will build a single page to gather some useful resource, in future
 * at the starting ,just a little trick.
 */

/*
 *  OK,Let's begin,如果不想看到这个动态加载缓慢
 *  在链接后面加一个 #/q 访问，即使用: http://arch.run/#/q 会快速载入
 *  首先给所有元素加上过渡效果
 */
* {
  transition: all 1s;
}

/*
 *  白色背景太单调了,我们来点背景
 */
html {
  color: rgb(222,222,222);
  background: rgb(0,43,54);
  overflow: hidden;
}
/*
 *  有点暗，增加点背景
 */
body{
  background: rgb(0,43,54);
}

/*
 * 美化一下工作区
 * 加上框框，整个区域居中，看着舒服
 * 在给框框加个3D阴影效果，高大上一点点
 */
.styleEditor {
  padding: .5em;
  border: 1px solid;
  overflow: auto;
  margin: 2.5vh 5vw;
  height: 90vh;
  width: 90vw;
  box-shadow: -4px 4px 2px 0 rgba(0,0,0,0.3);
  }
/*
 *代码高亮才不容易出错，给选择器，属性，标点符号，函数名啥的也都加上风格
*/
.token.selector{
  color: rgb(133,153,0);
}
.token.property{
  color: rgb(187,137,0);
}
.token.punctuation{
  color: yellow;
}
.token.function{
  color: rgb(42,161,152);
}
/*
 * 给编辑区来点鼠标悬浮效果，或许看着牛逼一点
 */
.styleEditor:hover {
  box-shadow: 0px 0px 40px 5px rgba(255,255,255,0.4);
}

/*
 * 高亮颜色好像不好看，换个风格，重新加一下
 */
.token.comment { color: #857F6B; font-size: 12px; font-style: italic; }
.token.selector { color: #E69F0F }
.token.property { color: #64D5EA; }
.token.punctuation { color: #ddd; }
.token.function { color: #BE84F2; }


/*
 * 加一些3D转换效果
 */
.styleEditor {
  position: fixed; left: 10px; top: 10px;
  transform: rotateY(10deg) translateZ(-100px);
}

/*
*emm，快要写正文了，缩小一下代码区，放到正中间上方，方便下面放内容
*/
.styleEditor {
  height: 25vh;
}

/*
*加点透视效果
*/
html {
  perspective: 1000px;
}

/*
 * 这个斜斜的3D效果有点难看，还是再改一下
 * 重新设置code编辑区,再搞到3D效果
 */
.styleEditor {
  z-index: 10000;
  position: fixed; left: 0; top: 0;
  transform: rotateX(-30deg) translateZ(0px);
}

/*
 * 接下来,为正文编辑做点准备
 * 设置设置一下正文区位置
 * 还要允许滚动，不然内容太长就看不见了
 */
 .resumeEditor{
  position: fixed;
  top: 25vh; left: 0; right: 0;
  padding: .5em;
  margin: 15px;
  height: 70vh;
  border: 1px solid;
  background: #FCFFDB; color: #222;
  overflow: auto;
  border-radius: 8px;
}

/*
 * 好，开始撸一下正文内容
 */

`,
  `
/*
 * 这是 Markdown 格式的，需要变成更友好的格式
 * 我们阔以用开源工具翻译到HTML
 */
`,
  `
/*
 * 显示Markdown格式更好看
 * 不过，格式还需要优化
 */
.resumeEditor{
  padding: 20px 4vw;
}

/*
*标题不能太大
*/
.resumeEditor h1{
  font-size:24px;
  }

/*
*副标题也不能太了
*/
.resumeEditor h2{
  display: inline-block;
    margin: 20px 0 10px;
  font-size: 20px;
  color: #007419;
  }

/*
*文本需要精致的排版
*/
.resumeEditor li{ font-size: 15px;}
.resumeEditor li strong{ color:#003174;}
.resumeEditor ul,.resumeEditor ol{ list-style: none; }
.resumeEditor ul> li::before{ content: '•'; margin-right: .5em; }
.resumeEditor ol { counter-reset: section; }
.resumeEditor ol li::before {
  counter-increment: section;
  content: counters(section, ".") " ";
  margin-right: .5em;
}
.resumeEditor blockquote {
  margin: 1em;
  padding: .5em;
  background: #ddd;
}

.resumeEditor p{
  font-size: 15px;
  margin-bottom: 0.5em;
}

.resumeEditor p strong{
  color:#003174;
}

/*
*如果在未来加图片，也需要圆角和阴影
*/
.resumeEditor img {
  width: 100%;
  border-radius: 5px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.25);
  margin-top: 10px;
}

hr {
  margin:20px 0;
}

/* 好了,Lets's review it ！*/

* {
  transition: all 1s;
}
.styleEditor {
  opacity:0;
  visibility:hidden;
  pointer-events:none;
}
.resumeEditor {
  top:0;
  height:95vh;
  z-index:10;
}
.background{
  position:fixed;
  inset:0;
  background: rgb(0,43,54);
  z-index:-10;
}

h3{
  margin-bottom: 10px;
}

`,
]

onMounted(async () => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const quickLoad =
    props.quick ||
    route.path === '/q' ||
    window.location.hash.startsWith('#/q')

  await loadMarkdown()
  await playIntroduction(quickLoad || prefersReducedMotion)
})

async function loadMarkdown() {
  try {
    const response = await fetch(
      new URL('contents/introduce.md', document.baseURI),
    )
    if (!response.ok) {
      throw new Error(`Markdown request failed with ${response.status}`)
    }
    fullMarkdown.value = await response.text()
  } catch (error) {
    console.error(error)
    fullMarkdown.value = '内容加载失败，请稍后重试。'
  }
}

async function playIntroduction(quickLoad) {
  await revealStyle(0, quickLoad ? 0 : 15)
  await revealText(fullMarkdown.value, quickLoad ? 0 : 10, (value) => {
    currentMarkdown.value = value
  })
  await revealStyle(1, 0)

  enableHtml.value = true
  await nextTick()

  await revealStyle(2, 0)
}

async function revealStyle(index, interval) {
  const target = fullStyle.slice(0, index + 1).join('')
  const start = currentStyle.value.length
  if (start >= target.length) {
    currentStyle.value = target
    return
  }

  await revealText(target.slice(start), interval, (value) => {
    currentStyle.value = target.slice(0, start) + value
  })
}

function revealText(target, interval, apply) {
  return new Promise((resolve) => {
    if (interval <= 0) {
      apply(target)
      resolve()
      return
    }

    const startedAt = performance.now()
    const duration = target.length * interval
    let index = 0

    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const nextIndex = Math.min(
        target.length,
        Math.floor(progress * target.length),
      )

      if (nextIndex > index) {
        index = nextIndex
        apply(target.slice(0, index))
      }

      if (index < target.length) {
        requestAnimationFrame(tick)
      } else {
        resolve()
      }
    }

    requestAnimationFrame(tick)
  })
}
</script>

<style>
html {
  min-height: 100%;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  background: rgb(0, 43, 54);
}

.app {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
