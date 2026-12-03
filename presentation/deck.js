(() => {
  const ACTS = ['Title', 'Goal and evolution', 'Software Analysis', 'Live learner demo', 'Jira', 'AI development and delivery', 'Quality assurance', 'Learning and evaluation']
  const EDIT_KEY = 'learnslop-deck-edits-v1'
  const stage = document.getElementById('stage')
  const scenes = [...stage.querySelectorAll('.scene')]
  const notesPanel = document.getElementById('notes-panel')
  const editBanner = document.getElementById('edit-banner')
  const audienceQuestion = stage.querySelector('.audience-question')
  const thanksMark = stage.querySelector('.thanks-mark')
  const thanksPoster = thanksMark.getAttribute('src')
  const verifyCommand = document.getElementById('verify-command')
  const verifyCopy = document.getElementById('verify-copy')
  const verifyCopyStatus = document.getElementById('verify-copy-status')
  const presenterChannel = new URLSearchParams(location.search).get('presenter')
  const isPresenter = presenterChannel !== null
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let index = 0
  let step = 0
  let channel = null
  let editing = false
  let timerStart = Date.now()

  const pad = (n) => String(n).padStart(2, '0')
  const maxStep = (scene) => Number(scene.dataset.steps || 0)
  const actOf = (scene) => Number(scene.dataset.act)

  function fit() {
    const box = isPresenter ? { w: window.innerWidth * 0.58, h: window.innerHeight } : { w: window.innerWidth, h: window.innerHeight }
    stage.style.setProperty('--scale', String(Math.min(box.w / 1920, box.h / 1080)))
  }

  const DUST_PAD = 160
  const PIXEL_STAGE_MS = 260
  const PIXEL_STAGES = [240, 120, 60]
  const DISSOLVE_MS = 1400
  const dustRuns = new Map()

  function sampleGrid(img, cols) {
    const rows = Math.max(1, Math.round(cols * img.naturalHeight / img.naturalWidth))
    const sample = document.createElement('canvas')
    sample.width = cols
    sample.height = rows
    const context = sample.getContext('2d', { willReadFrequently: true })
    context.drawImage(img, 0, 0, cols, rows)
    return { cols, rows, canvas: sample, data: context.getImageData(0, 0, cols, rows).data }
  }

  function stopDust(figure) {
    const frameId = dustRuns.get(figure)
    if (frameId !== undefined) cancelAnimationFrame(frameId)
    dustRuns.delete(figure)
    const canvas = figure.querySelector('canvas')
    const context = canvas.getContext('2d')
    context.setTransform(1, 0, 0, 1, 0, 0)
    context.clearRect(0, 0, canvas.width, canvas.height)
  }

  function driftAway(figure) {
    figure.classList.remove('gone')
    figure.classList.add('drift')
  }

  function dissolve(figure) {
    const img = figure.querySelector('img')
    const canvas = figure.querySelector('canvas')
    const context = canvas.getContext('2d')
    const width = figure.offsetWidth
    const height = figure.offsetHeight
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.round((width + DUST_PAD * 2) * dpr)
    canvas.height = Math.round((height + DUST_PAD * 2) * dpr)
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    context.imageSmoothingEnabled = false
    let stages
    try {
      stages = PIXEL_STAGES.map((cols) => sampleGrid(img, cols))
    } catch (error) {
      driftAway(figure)
      return
    }
    const final = stages[stages.length - 1]
    const cellWidth = width / final.cols
    const cellHeight = height / final.rows
    const particles = []
    for (let y = 0; y < final.rows; y++) {
      for (let x = 0; x < final.cols; x++) {
        const i = (y * final.cols + x) * 4
        const alpha = final.data[i + 3] / 255
        if (alpha < 0.1) continue
        particles.push({
          x: DUST_PAD + x * cellWidth,
          y: DUST_PAD + y * cellHeight,
          w: cellWidth,
          h: cellHeight,
          alpha,
          color: `rgb(${final.data[i]} ${final.data[i + 1]} ${final.data[i + 2]})`,
          start: 900 * (x / final.cols) + Math.random() * 300,
          drift: 120 + Math.random() * 160,
          lift: 40 + Math.random() * 120,
        })
      }
    }
    const pixelMs = PIXEL_STAGE_MS * stages.length
    const area = { w: width + DUST_PAD * 2, h: height + DUST_PAD * 2 }
    const t0 = performance.now()
    const total = pixelMs + 1200 + DISSOLVE_MS
    const frame = (now) => {
      const t = now - t0
      context.clearRect(0, 0, area.w, area.h)
      if (t < pixelMs) {
        const stage = stages[Math.max(0, Math.floor(t / PIXEL_STAGE_MS))]
        context.drawImage(stage.canvas, DUST_PAD, DUST_PAD, width, height)
      } else {
        for (const p of particles) {
          const k = (t - pixelMs - p.start) / DISSOLVE_MS
          if (k >= 1) continue
          const moving = k > 0
          context.globalAlpha = p.alpha * (moving ? 1 - k : 1)
          context.fillStyle = p.color
          context.fillRect(moving ? p.x + p.drift * k : p.x, moving ? p.y - p.lift * k : p.y, p.w, p.h)
        }
        context.globalAlpha = 1
      }
      if (t < total) dustRuns.set(figure, requestAnimationFrame(frame))
      else {
        dustRuns.delete(figure)
        context.clearRect(0, 0, area.w, area.h)
      }
    }
    dustRuns.set(figure, requestAnimationFrame(frame))
  }

  function setDust(figure, gone) {
    const dusted = figure.dataset.state === 'gone'
    if (dusted === gone) return
    stopDust(figure)
    figure.dataset.state = gone ? 'gone' : ''
    figure.classList.remove('drift')
    figure.classList.toggle('gone', gone)
    const img = figure.querySelector('img')
    if (gone && img.naturalWidth > 0 && !reduceMotion.matches && !document.documentElement.classList.contains('calm')) dissolve(figure)
  }

  function applyBuild(scene, s) {
    scene.dataset.step = String(s)
    scene.querySelectorAll('[data-at]').forEach((el) => el.classList.toggle('in', s >= Number(el.dataset.at)))
    scene.querySelectorAll('[data-out]').forEach((el) => el.classList.toggle('out', s >= Number(el.dataset.out)))
    scene.querySelectorAll('[data-mv]').forEach((el) => el.classList.toggle('mv', s >= Number(el.dataset.mv)))
    scene.querySelectorAll('[data-on]').forEach((el) => el.classList.toggle('on', el.dataset.on.split(' ').map(Number).includes(s)))
    scene.querySelectorAll('[data-dust]').forEach((el) => setDust(el, s >= Number(el.dataset.dust)))
  }

  function countUp(scene) {
    scene.querySelectorAll('[data-count]').forEach((el) => {
      const holder = el.closest('[data-at]')
      const visible = !holder || holder.classList.contains('in')
      const target = Number(el.dataset.count)
      if (!visible) { el.dataset.shown = ''; return }
      if (el.dataset.shown === '1') return
      el.dataset.shown = '1'
      if (reduceMotion.matches || document.documentElement.classList.contains('calm')) { el.textContent = String(target); return }
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 1100)
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
  }

  function notesHtml(scene) {
    const src = scene.querySelector(`.notes[data-notes-at="${scene.dataset.step}"]`) || scene.querySelector('.notes')
    if (!src) return ''
    return src.innerHTML
  }

  function syncClosingArt() {
    const animate = scenes[index].id === 'thanks' && !reduceMotion.matches && !document.documentElement.classList.contains('calm')
    const source = animate ? thanksMark.dataset.motionSrc : thanksPoster
    if (thanksMark.getAttribute('src') !== source) thanksMark.src = source
  }

  function render(broadcast) {
    scenes.forEach((scene, i) => {
      const active = i === index
      scene.classList.toggle('active', active)
      scene.classList.toggle('past', i < index)
      scene.setAttribute('aria-hidden', String(!active))
      scene.inert = !active
      if (!active) scene.querySelectorAll('[data-count]').forEach((el) => { el.dataset.shown = '' })
    })
    const scene = scenes[index]
    applyBuild(scene, step)
    syncClosingArt()
    if (scene.id !== 'one-change' || step !== 2) {
      verifyCopy.textContent = 'Copy'
      verifyCopyStatus.textContent = ''
    }
    countUp(scene)
    const act = actOf(scene)
    const total = maxStep(scene)
    document.getElementById('np-title').textContent = pad(act) + ' ' + ACTS[act - 1]
    document.getElementById('np-meta').textContent = 'Scene ' + (index + 1) + ' of ' + scenes.length + ' · build ' + (step + 1) + ' of ' + (total + 1)
    document.getElementById('np-body').innerHTML = notesHtml(scene)
    if (isPresenter) {
      document.getElementById('p-pos').textContent = 'Scene ' + (index + 1) + '/' + scenes.length + ' · build ' + (step + 1) + '/' + (total + 1)
      document.getElementById('p-title').textContent = pad(act) + ' ' + ACTS[act - 1] + ' · ' + scene.id
      document.getElementById('p-notes').innerHTML = notesHtml(scene)
      const nextScene = scenes[index + 1]
      document.getElementById('p-next').textContent = step < total ? 'Next: build ' + (step + 2) + ' of ' + (total + 1) + ' on this scene' : nextScene ? 'Next scene: ' + nextScene.id + ' (' + ACTS[actOf(nextScene) - 1] + ')' : 'End of deck'
    }
    try { history.replaceState(null, '', location.pathname + location.search + '#' + (index + 1) + '.' + step) } catch (e) { void e }
    if (broadcast) channel?.postMessage({ index, step })
  }

  function go(i, s, broadcast = true) {
    index = Math.max(0, Math.min(scenes.length - 1, i))
    step = Math.max(0, Math.min(maxStep(scenes[index]), s))
    render(broadcast)
  }

  function next() {
    if (step < maxStep(scenes[index])) go(index, step + 1)
    else if (index < scenes.length - 1) go(index + 1, 0)
  }

  function prev() {
    if (step > 0) go(index, step - 1)
    else if (index > 0) go(index - 1, maxStep(scenes[index - 1]))
  }

  function toggleNotes(force) {
    const show = typeof force === 'boolean' ? force : notesPanel.hidden
    notesPanel.hidden = !show
  }

  function toggleFullscreen() {
    const root = document.documentElement
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen?.()
    else if (root.requestFullscreen) root.requestFullscreen().catch(() => {})
    else root.webkitRequestFullscreen?.()
  }

  function connectPresenter(channelId) {
    channel?.close()
    channel = new BroadcastChannel(`learnslop-deck:${channelId}`)
    channel.addEventListener('message', ({ data }) => {
      if (!Number.isInteger(data?.index) || !Number.isInteger(data.step)) return
      go(data.index, data.step, false)
    })
  }

  function openPresenter() {
    if (isPresenter) return
    const channelId = crypto.randomUUID()
    const url = new URL(location.href)
    url.searchParams.set('presenter', channelId)
    if (window.open(url, 'learnslop-presenter', 'width=1400,height=820')) connectPresenter(channelId)
  }

  function loadEdits() {
    try { return JSON.parse(localStorage.getItem(EDIT_KEY) || '{}') || {} } catch (e) { return {} }
  }

  function saveEdits(map) {
    try { localStorage.setItem(EDIT_KEY, JSON.stringify(map)) } catch (e) { void e }
  }

  const editables = []
  scenes.forEach((scene) => {
    scene.querySelectorAll(':is(h1,h2,h3,p,li,q,figcaption,span,strong,b,small,em):not(.title-ai)').forEach((el, i) => {
      if (el.closest('.notes') || el.closest('a') || el.children.length || !el.textContent.trim()) return
      el.dataset.editKey ||= scene.id + ':' + i
      el.dataset.original = el.textContent
      editables.push(el)
    })
  })

  function applyEdits() {
    const saved = loadEdits()
    editables.forEach((el) => {
      const value = saved[el.dataset.editKey]
      if (typeof value === 'string') el.textContent = value
    })
  }

  function prepareAudienceQuestion() {
    const parts = audienceQuestion.textContent.match(/\s+|\S+/g) || []
    let wordIndex = 0
    audienceQuestion.replaceChildren(...parts.map((part) => {
      if (!part.trim()) return part
      const word = document.createElement('span')
      word.className = 'question-word'
      word.textContent = part
      word.style.setProperty('--word-index', String(wordIndex++))
      return word
    }))
    audienceQuestion.parentElement.style.setProperty('--last-word-index', String(Math.max(0, wordIndex - 1)))
  }

  function setEditing(on) {
    editing = on
    document.body.classList.toggle('editing', on)
    editBanner.hidden = !on
    if (on) audienceQuestion.replaceChildren(audienceQuestion.textContent)
    else prepareAudienceQuestion()
    editables.forEach((el) => {
      if (on) {
        try { el.contentEditable = 'plaintext-only' } catch (e) { el.contentEditable = 'true' }
        if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true'
        el.spellcheck = true
      } else {
        el.removeAttribute('contenteditable')
      }
    })
    if (!on && document.activeElement && document.activeElement.blur) document.activeElement.blur()
  }

  stage.addEventListener('input', (event) => {
    const el = event.target.closest && event.target.closest('[data-edit-key]')
    if (!el || !editing) return
    const map = loadEdits()
    map[el.dataset.editKey] = el.textContent
    saveEdits(map)
  })

  stage.addEventListener('paste', (event) => {
    if (!editing) return
    event.preventDefault()
    const text = (event.clipboardData && event.clipboardData.getData('text/plain')) || ''
    document.execCommand('insertText', false, text.replace(/\s+/g, ' '))
  })

  document.getElementById('edit-reset').addEventListener('click', () => {
    try { localStorage.removeItem(EDIT_KEY) } catch (e) { void e }
    editables.forEach((el) => { el.textContent = el.dataset.original })
  })
  document.getElementById('edit-done').addEventListener('click', () => setEditing(false))

  function copyVerifySelection() {
    const selection = window.getSelection()
    if (!selection) return false
    const previous = Array.from({ length: selection.rangeCount }, (_, i) => selection.getRangeAt(i))
    const range = document.createRange()
    range.selectNodeContents(verifyCommand)
    selection.removeAllRanges()
    selection.addRange(range)
    try { return document.execCommand('copy') }
    catch { return false }
    finally {
      selection.removeAllRanges()
      previous.forEach((item) => selection.addRange(item))
    }
  }

  verifyCopy.addEventListener('click', async () => {
    let copied = true
    try { await navigator.clipboard.writeText(verifyCommand.textContent) }
    catch { copied = copyVerifySelection() }
    if (scenes[index].id !== 'one-change' || step !== 2) return
    verifyCopy.textContent = copied ? 'Copied' : 'Copy failed'
    verifyCopyStatus.textContent = copied ? 'Verification command copied.' : 'Select and copy the command.'
  })

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const target = event.target
    if (editing && target && target.isContentEditable) {
      if (event.key === 'Escape') { event.preventDefault(); setEditing(false) }
      if (event.key === 'Enter') event.preventDefault()
      return
    }
    const onButton = target && (target.tagName === 'BUTTON' || target.tagName === 'A')
    switch (event.key) {
      case 'ArrowRight': case 'PageDown': case 'ArrowDown': event.preventDefault(); next(); break
      case 'ArrowLeft': case 'PageUp': case 'ArrowUp': event.preventDefault(); prev(); break
      case ' ': if (!onButton) { event.preventDefault(); if (event.shiftKey) prev(); else next() } break
      case 'Home': event.preventDefault(); go(0, 0); break
      case 'End': event.preventDefault(); go(scenes.length - 1, maxStep(scenes[scenes.length - 1])); break
      case 'f': case 'F': toggleFullscreen(); break
      case 'n': case 'N': toggleNotes(); break
      case 'p': case 'P': openPresenter(); break
      case 'e': case 'E': setEditing(!editing); break
      case 'm': case 'M': document.documentElement.classList.toggle('calm'); syncClosingArt(); break
      case 'Escape': if (editing) setEditing(false); else toggleNotes(false); break
      default: break
    }
  })

  let touchX = null
  stage.addEventListener('touchstart', (event) => { touchX = event.touches[0].clientX }, { passive: true })
  stage.addEventListener('touchend', (event) => {
    if (touchX === null || editing) return
    const dx = event.changedTouches[0].clientX - touchX
    if (Math.abs(dx) > 60) { if (dx < 0) next(); else prev() }
    touchX = null
  })

  if (isPresenter) {
    document.body.classList.add('presenter')
    if (presenterChannel) connectPresenter(presenterChannel)
    document.title = 'Presenter · LearnSlop Final Deck'
    document.getElementById('p-next-btn').addEventListener('click', next)
    document.getElementById('p-back').addEventListener('click', prev)
    document.getElementById('p-reset').addEventListener('click', () => { timerStart = Date.now() })
    const timer = document.getElementById('p-timer')
    const tick = () => {
      const sec = Math.floor((Date.now() - timerStart) / 1000)
      timer.textContent = pad(Math.floor(sec / 60)) + ':' + pad(sec % 60)
    }
    setInterval(tick, 1000)
  }

  document.querySelectorAll('.dust-figure').forEach((figure) => {
    const img = figure.querySelector('img')
    const mark = () => { if (!img.naturalWidth) figure.classList.add('missing') }
    img.addEventListener('error', mark)
    if (img.complete) mark()
  })
  window.addEventListener('resize', fit)
  reduceMotion.addEventListener('change', syncClosingArt)
  fit()
  applyEdits()
  prepareAudienceQuestion()
  const m = /^#(\d+)\.(\d+)$/.exec(location.hash)
  if (m) go(Number(m[1]) - 1, Number(m[2]), false)
  else go(0, 0, false)
})()
