export async function renderSafeHtml(element, html) {
  if ('setHTML' in Element.prototype) {
    element.setHTML(html)
    return
  }

  const module = await import('dompurify')
  const DOMPurify = module.default ?? module

  element.innerHTML = DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
  })
}
