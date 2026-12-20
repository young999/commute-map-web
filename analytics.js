// Install before GTM so its first page view cannot read an unfiltered URL.
;(() => {
  if (window.self !== window.top || window.gtag) return

  const key = 'comapt.analytics'
  const url = new URL(location.href)
  const mode = url.searchParams.get('analytics')
  const changing = mode === 'off' || mode === 'on'
  let excluded = true
  try {
    if (mode === 'off') window.localStorage.setItem(key, 'off')
    if (mode === 'on') window.localStorage.removeItem(key)
    excluded = window.localStorage.getItem(key) === 'off'
  } catch {
    // If storage is blocked, never assume a previous opt-out has expired.
    if (changing) window.alert('설정을 저장하지 못했습니다. 이 페이지에서는 통계를 수집하지 않습니다.')
    return
  }
  if (changing) {
    url.searchParams.delete('analytics')
    window.history.replaceState(window.history.state, '', url.href)
  }
  if (excluded) return

  // Stop the already loaded GA4 stream in other tabs and restored pages.
  function syncPreference() {
    try {
      window['ga-disable-G-7KTPX1D0WD'] = window.localStorage.getItem(key) === 'off'
    } catch {
      window['ga-disable-G-7KTPX1D0WD'] = true
    }
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) syncPreference()
  })
  window.addEventListener('pageshow', syncPreference)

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
