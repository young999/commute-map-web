// Install before GTM so its first page view cannot read an unfiltered URL.
;(() => {
  if (window.self !== window.top || window.gtag) return

  const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_id', 'utm_term', 'gclid']
  function pageUrl(value) {
    if (!value) return ''
    try {
      const url = new URL(value, location.origin)
      const result = new URL(url.origin + url.pathname)
      for (const key of campaignKeys) {
        const param = url.searchParams.get(key)
        if (param) result.searchParams.set(key, param)
      }
      return result.href
    } catch {
      return ''
    }
  }

  const layer = window.dataLayer = window.dataLayer || []
  function gtag() { layer.push(arguments) }
  window.gtag = gtag

  function setPage(current, previous) {
    gtag('set', {
      page_location: current,
      page_referrer: previous,
      page_title: new URL(current).pathname,
    })
  }

  // Enhanced measurement overrides the defaults with both history URLs.
  // Only edit GTM's event, never the browser's URL or Vue Router's state.
  function protectHistory() {
    const push = layer.push
    layer.push = function (...entries) {
      for (const entry of entries) {
        if (entry?.event !== 'gtm.historyChange-v2' && entry?.event !== 'gtm.historyChange') continue
        const previous = pageUrl(entry['gtm.oldUrl'])
        const current = pageUrl(entry['gtm.newUrl']) || pageUrl(location.href)
        entry['gtm.oldUrl'] = previous
        entry['gtm.newUrl'] = current
        entry['gtm.oldUrlFragment'] = ''
        entry['gtm.newUrlFragment'] = ''
        if (current && current !== previous) setPage(current, previous)
      }
      return push.apply(this, entries)
    }
  }

  setPage(pageUrl(location.href), document.referrer ? new URL(document.referrer).origin : '')
  gtag('js', new Date())
  const tag = document.createElement('script')
  tag.onload = protectHistory
  tag.async = true
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-MJLG5VSX'
  document.head.appendChild(tag)
})()
