window.__ModuleLoader__.load({
  id: 'dsh-share',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'dsh-share'
    const zh = {
      'button': '导出长图',
      'button.title': '勾选会话消息并导出为 PNG 长图',
      'dialog.title': '导出对话长图',
      'dialog.description': '勾选要包含的消息，将按时间顺序生成一张 PNG 长图。',
      'dialog.hintRecent': '消息较多，当前只选中了最近的部分；可以继续勾选。',
      'dialog.loading': '正在读取会话消息…',
      'dialog.empty': '当前会话还没有可导出的消息。',
      'dialog.selectAll': '全选',
      'dialog.clear': '清空',
      'dialog.selected': '已选 {count} 条',
      'dialog.cancel': '取消',
      'dialog.export': '生成并下载',
      'dialog.exporting': '正在生成…',
      'dialog.close': '关闭',
      'dialog.retry': '重试',
      'dialog.recent': '仅选最近',
      'role.user': '你',
      'role.assistant': 'Agent',
      'error.load': '读取会话消息失败，请稍后重试。',
      'error.export': '生成长图失败，请稍后重试。',
      'error.tooLong': '所选内容过长，无法生成单张长图，请减少消息后重试。',
      'success.exported': '长图已导出',
      'image.badge': '对话记录',
      'image.untitled': '未命名对话',
      'image.meta': '共 {count} 条消息 · {date}',
      'image.footer': '对话长图 · 仅包含所选消息',
      'file.prefix': '对话长图',
    }
    const en = {
      'button': 'Export image',
      'button.title': 'Choose conversation messages and export them as a PNG image',
      'dialog.title': 'Export conversation image',
      'dialog.description': 'Choose the messages to include. They will be rendered top to bottom as one PNG.',
      'dialog.hintRecent': 'This conversation is long, so only recent messages are selected. You can add more.',
      'dialog.loading': 'Loading messages…',
      'dialog.empty': 'There are no exportable messages in this conversation yet.',
      'dialog.selectAll': 'Select all',
      'dialog.clear': 'Clear',
      'dialog.selected': '{count} selected',
      'dialog.cancel': 'Cancel',
      'dialog.export': 'Generate and download',
      'dialog.exporting': 'Generating…',
      'dialog.close': 'Close',
      'dialog.retry': 'Retry',
      'dialog.recent': 'Use recent',
      'role.user': 'You',
      'role.assistant': 'Agent',
      'error.load': 'Could not load the conversation messages. Try again.',
      'error.export': 'Could not generate the image. Try again.',
      'error.tooLong': 'The selected content is too long for one image. Remove some messages and try again.',
      'success.exported': 'Image exported',
      'image.badge': 'Conversation',
      'image.untitled': 'Untitled conversation',
      'image.meta': '{count} messages · {date}',
      'image.footer': 'Conversation image · selected messages only',
      'file.prefix': 'conversation',
    }

    const CSS = `
.dsh-share-header-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  gap: 5px;
  min-width: 28px;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: color .15s ease, background-color .15s ease;
}
.dsh-share-header-button:hover {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-brand-primary);
}
.dsh-share-header-button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-share-header-button svg {
  flex: none;
  width: 15px;
  height: 15px;
}
.dsh-share-backdrop {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 42%, transparent);
}
.dsh-share-dialog {
  width: min(744px, 100%);
  max-height: min(84vh, 780px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 16px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 24px 64px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
  outline: none;
}
.dsh-share-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 22px 24px 14px;
}
.dsh-share-head-text {
  flex: 1;
  min-width: 0;
}
.dsh-share-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
}
.dsh-share-desc {
  margin: 5px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}
.dsh-share-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.dsh-share-close:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-share-close:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-share-close:disabled {
  opacity: .4;
  cursor: default;
}
.dsh-share-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 24px 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-share-hint {
  margin: 0 24px 10px;
  padding: 8px 11px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-share-toolbar-actions {
  display: flex;
  gap: 4px;
}
.dsh-share-linkbtn {
  padding: 4px 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dsh-share-linkbtn:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-share-linkbtn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-share-list {
  flex: 1;
  min-height: 120px;
  overflow: auto;
  margin: 0 16px;
  padding: 4px 8px 6px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  overscroll-behavior: contain;
}
.dsh-share-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 8px;
  border-radius: 9px;
  cursor: pointer;
}
.dsh-share-row:hover {
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-share-check {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 2px 0 0;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}
.dsh-share-index {
  flex: none;
  width: 22px;
  padding-top: 1px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.dsh-share-role {
  flex: none;
  min-width: 40px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  text-align: center;
}
.dsh-share-role-user {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.dsh-share-role-assistant {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.dsh-share-snippet {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-share-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 180px;
  padding: 24px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  text-align: center;
}
.dsh-share-error {
  color: var(--dsw-alias-state-error-primary);
}
.dsh-share-spinner {
  width: 22px;
  height: 22px;
  border: 2px solid var(--dsw-alias-border-l1);
  border-top-color: var(--dsw-alias-brand-primary);
  border-radius: 50%;
  animation: dsh-share-spin .8s linear infinite;
}
@keyframes dsh-share-spin {
  to { transform: rotate(360deg); }
}
.dsh-share-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 24px 20px;
}
.dsh-share-foot-status {
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-share-foot-status[data-tone="success"] {
  color: var(--dsw-alias-state-success-primary);
}
.dsh-share-foot-status[data-tone="error"] {
  color: var(--dsw-alias-state-error-primary);
}
.dsh-share-foot-actions {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}
.dsh-share-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  padding: 0 16px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.dsh-share-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-share-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dsh-share-btn:disabled {
  opacity: .45;
  cursor: default;
}
.dsh-share-btn-primary {
  border-color: transparent;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-bg-base);
}
.dsh-share-btn-primary:hover:not(:disabled) {
  background: var(--dsw-alias-brand-primary);
  filter: brightness(.94);
}
@media (pointer: coarse) {
  .dsh-share-close { width: 40px; height: 40px; }
  .dsh-share-row { padding: 12px 8px; }
  .dsh-share-btn { height: 40px; }
}
@media (max-width: 600px) {
  .dsh-share-backdrop { padding: 12px; }
  .dsh-share-dialog { max-height: 90vh; max-height: 90dvh; }
  .dsh-share-head { padding: 18px 18px 12px; }
  .dsh-share-hint { margin: 0 18px 8px; }
  .dsh-share-toolbar { padding: 0 18px 8px; }
  .dsh-share-list { margin: 0 10px; }
  .dsh-share-foot { padding: 12px 18px 16px; flex-wrap: wrap; gap: 10px 16px; }
  .dsh-share-foot-actions { width: 100%; justify-content: flex-end; flex-wrap: wrap; }
  .dsh-share-header-button { width: 28px; min-width: 28px; padding: 0; }
  .dsh-share-header-label { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-share-spinner { animation-duration: 2.4s; }
  .dsh-share-header-button { transition: none; }
}
`

    function getInitialState() {
      return {
        open: false,
        sessionId: null,
        status: 'closed',
        title: '',
        messages: [],
        selected: {},
        hintRecent: false,
        busy: false,
        error: null,
        notice: null,
      }
    }

    const RECENT_TEXT_BUDGET = 10000

    function selectRecentMessages(messages) {
      const selected = {}
      let total = 0
      let count = 0
      for (let index = messages.length - 1; index >= 0; index--) {
        const length = messages[index].text.length
        if (count > 0 && total + length > RECENT_TEXT_BUDGET) break
        selected[messages[index].id] = true
        total += length
        count++
      }
      return { selected, partial: count < messages.length }
    }

    function createShareController(fetcher, t) {
      let state = getInitialState()
      let token = 0
      let abort = null
      const listeners = new Set()

      const emit = () => {
        for (const listener of Array.from(listeners)) listener()
      }
      const set = (patch) => {
        state = { ...state, ...patch }
        emit()
      }

      const load = async (sessionId) => {
        abort?.abort()
        const mine = ++token
        abort = new AbortController()
        set({
          open: true,
          sessionId,
          status: 'loading',
          title: '',
          messages: [],
          selected: {},
          hintRecent: false,
          busy: false,
          error: null,
          notice: null,
        })
        try {
          const response = await fetcher(`api/session.share.messages?sessionId=${encodeURIComponent(sessionId)}`, {
            signal: abort.signal,
            headers: { accept: 'application/json' },
          })
          if (!response.ok) throw new Error(`HTTP ${response.status}`)
          const payload = await response.json()
          if (mine !== token) return
          const messages = Array.isArray(payload?.messages)
            ? payload.messages.filter(message =>
                message !== null
                && typeof message === 'object'
                && typeof message.id === 'string'
                && (message.role === 'user' || message.role === 'assistant')
                && typeof message.text === 'string'
                && message.text.trim() !== '')
            : []
          const { selected, partial } = selectRecentMessages(messages)
          set({
            status: 'ready',
            title: typeof payload?.title === 'string' ? payload.title : '',
            messages,
            selected,
            hintRecent: partial,
          })
        } catch (error) {
          if (mine !== token || error?.name === 'AbortError') return
          set({ status: 'error', error: 'load' })
        }
      }

      const controller = {
        get() { return state },
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        open(sessionId) { void load(sessionId) },
        close() {
          if (state.busy) return
          token++
          abort?.abort()
          abort = null
          set(getInitialState())
        },
        toggle(id, checked) {
          if (state.busy) return
          const selected = { ...state.selected }
          if (checked) selected[id] = true
          else delete selected[id]
          set({ selected, hintRecent: false, notice: null, error: null })
        },
        setAll(checked) {
          if (state.busy) return
          const selected = {}
          if (checked) for (const message of state.messages) selected[message.id] = true
          set({ selected, hintRecent: false, notice: null, error: null })
        },
        selectRecent() {
          if (state.busy) return
          const { selected, partial } = selectRecentMessages(state.messages)
          set({ selected, hintRecent: partial, notice: null, error: null })
        },
        async exportSelected() {
          if (state.busy || state.status !== 'ready') return
          const current = state
          const messages = current.messages.filter(message => current.selected[message.id] === true)
          if (messages.length === 0) return
          set({ busy: true, error: null, notice: null })
          await new Promise(resolve => setTimeout(resolve, 30))
          try {
            const date = new Intl.DateTimeFormat(undefined, {
              year: 'numeric', month: '2-digit', day: '2-digit',
            }).format(new Date())
            const blob = await renderLongImage({
              title: current.title.trim() === '' ? t('image.untitled') : current.title.trim(),
              messages,
              date,
              labels: {
                badge: t('image.badge'),
                meta: t('image.meta', { count: messages.length, date }),
                footer: t('image.footer'),
                user: t('role.user'),
                assistant: t('role.assistant'),
              },
            })
            downloadBlob(blob, makeFilename(t('file.prefix'), current.title, date))
            set({ busy: false, notice: 'exported' })
          } catch (error) {
            set({
              busy: false,
              error: error?.code === 'TOO_LONG' ? 'tooLong' : 'export',
            })
          }
        },
      }
      return controller
    }

    function useShareState(controller) {
      const [state, setState] = React.useState(controller.get())
      React.useEffect(() => controller.subscribe(() => setState(controller.get())), [controller])
      return state
    }

    function makeFilename(prefix, title, date) {
      const safe = String(title || '')
        .replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 40)
      return `${prefix}-${safe || date.replace(/\D/g, '-')}.png`
    }

    function downloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = filename
      anchor.style.display = 'none'
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 5000)
    }

    // ---------------------------------------------------------------------
    // Canvas long-image renderer
    // ---------------------------------------------------------------------

    const IMG = {
      width: 900,
      margin: 44,
      top: 54,
      radius: 20,
      cardPad: 28,
      roleHeight: 30,
      roleGap: 14,
      cardGap: 24,
      bg: '#f2f5fa',
      ink: '#172033',
      muted: '#5d6a7c',
      soft: '#8a95a5',
      border: '#d9e1ec',
      userBg: '#f0f6ff',
      userBorder: '#d3e2ff',
      userAccent: '#2f6fe4',
      assistantBg: '#ffffff',
      assistantBorder: '#dce3ec',
      assistantAccent: '#1f2937',
      codeBg: '#f5f7fa',
      codeBorder: '#e0e6ee',
      codeInk: '#263244',
      badgeBg: '#e3edff',
      badgeInk: '#1e56bd',
      divider: '#d5dde9',
      footer: '#7c8798',
    }
    const SANS = '"Segoe UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Noto Sans CJK SC", sans-serif'
    const MONO = '"Cascadia Code", "SFMono-Regular", Consolas, "Liberation Mono", "Courier New", monospace'

    function font(size, weight = 400, mono = false) {
      return `${weight} ${size}px ${mono ? MONO : SANS}`
    }

    let segmenter
    function units(text) {
      if (segmenter === undefined) {
        segmenter = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
          ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
          : null
      }
      if (segmenter !== null) {
        const result = []
        for (const part of segmenter.segment(text)) result.push(part.segment)
        return result
      }
      return Array.from(text)
    }

    function wrapText(ctx, text, fontSpec, maxWidth) {
      ctx.font = fontSpec
      const lines = []
      const paragraphs = String(text).replace(/\r\n?/g, '\n').split('\n')
      for (const paragraph of paragraphs) {
        if (paragraph === '') {
          lines.push('')
          continue
        }
        const tokens = tokenizeForWrap(paragraph)

        let line = ''
        let width = 0
        const pushLine = () => {
          lines.push(line.replace(/\s+$/u, ''))
          line = ''
          width = 0
        }
        for (const token of tokens) {
          if (isSpaceUnit(token)) {
            if (line !== '') {
              line += token
              width += ctx.measureText(token).width
            }
            continue
          }
          const tokenWidth = ctx.measureText(token).width
          if (line !== '' && width + tokenWidth > maxWidth) pushLine()
          if (line === '' && tokenWidth > maxWidth) {
            for (const unit of units(token)) {
              const unitWidth = ctx.measureText(unit).width
              if (line !== '' && width + unitWidth > maxWidth) pushLine()
              line += unit
              width += unitWidth
            }
          } else {
            line += token
            width += tokenWidth
          }
        }
        if (line !== '') lines.push(line.replace(/\s+$/u, ''))
      }
      return lines
    }

    const CLOSING_PUNCTUATION = new Set(Array.from('，。、；：！？）】》」』”’…—,.!?;:%)]}»'))
    const OPENING_PUNCTUATION = new Set(Array.from('（【《「『“‘([{«'))

    function isSpaceUnit(unit) {
      return /^\s$/u.test(unit)
    }

    function tokenizeForWrap(paragraph) {
      const tokens = []
      let buffer = ''
      const flush = () => {
        if (buffer !== '') {
          tokens.push(buffer)
          buffer = ''
        }
      }
      for (const unit of units(paragraph)) {
        if (isSpaceUnit(unit)) {
          flush()
          tokens.push(unit)
          continue
        }
        if (CLOSING_PUNCTUATION.has(unit)) {
          if (buffer !== '') {
            buffer += unit
          } else if (tokens.length > 0 && !isSpaceUnit(tokens[tokens.length - 1])) {
            tokens[tokens.length - 1] += unit
          } else {
            buffer = unit
          }
          continue
        }
        if (OPENING_PUNCTUATION.has(unit)) {
          flush()
          buffer = unit
          continue
        }
        if (isCjkLike(unit)) {
          if (buffer !== '' && Array.from(buffer).every(char => OPENING_PUNCTUATION.has(char))) {
            tokens.push(buffer + unit)
            buffer = ''
          } else {
            flush()
            tokens.push(unit)
          }
          continue
        }
        buffer += unit
      }
      flush()
      return tokens
    }

    function isCjkLike(unit) {
      const first = unit.codePointAt(0) ?? 0
      return (first >= 0x2e80 && first <= 0x9fff)
        || (first >= 0xf900 && first <= 0xfaff)
        || (first >= 0xff00 && first <= 0xffef)
    }

    function cleanInline(text) {
      return String(text)
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '[$1]')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1$2')
        .replace(/~~([^~]+)~~/g, '$1')
        .replace(/<br\s*\/?>/gi, '\n')
    }

    function layoutBlocks(ctx, source, maxWidth) {
      const blocks = []
      let cursor = 0
      const add = (block) => {
        block.top = cursor
        blocks.push(block)
        cursor += block.height
      }
      const gap = (height) => {
        if (blocks.length > 0) cursor += height
      }

      const rawLines = String(source).replace(/\r\n?/g, '\n').split('\n')
      let index = 0
      while (index < rawLines.length) {
        const raw = rawLines[index]
        const line = raw.replace(/\t/g, '  ')

        if (line.trim() === '') {
          gap(12)
          index++
          continue
        }

        const fence = /^\s*(`{3,}|~{3,})\s*([^\s`]*)?/.exec(line)
        if (fence !== null) {
          index++
          const code = []
          const closing = new RegExp(`^\\s*${fence[1][0] === '`' ? '`' : '~'}{${fence[1].length},}\\s*$`)
          while (index < rawLines.length && !closing.test(rawLines[index])) {
            code.push(rawLines[index].replace(/\t/g, '  '))
            index++
          }
          if (index < rawLines.length) index++
          const codeFont = font(18, 400, true)
          const wrapped = []
          for (const codeLine of (code.length > 0 ? code : [''])) {
            for (const wrappedLine of wrapText(ctx, codeLine, codeFont, maxWidth - 36)) wrapped.push(wrappedLine)
          }
          const pad = 18
          const lineHeight = 28
          const boxHeight = pad * 2 + Math.max(1, wrapped.length) * lineHeight
          add({
            type: 'code',
            lines: wrapped,
            font: codeFont,
            lineHeight,
            pad,
            boxHeight,
            height: boxHeight + 14,
          })
          continue
        }

        let match = /^\s{0,3}(#{1,6})\s+(.*)$/.exec(line)
        if (match !== null) {
          const level = match[1].length
          const size = level === 1 ? 32 : level === 2 ? 28 : 26
          const headingFont = font(size, 600)
          const wrapped = wrapText(ctx, cleanInline(match[2]), headingFont, maxWidth)
          const lineHeight = Math.round(size * 1.45)
          add({
            type: 'text',
            lines: wrapped,
            font: headingFont,
            lineHeight,
            padTop: 4,
            color: IMG.ink,
            height: wrapped.length * lineHeight + 12,
          })
          index++
          continue
        }

        if (/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
          add({ type: 'rule', height: 30 })
          index++
          continue
        }

        match = /^(\s*)[-*+]\s+(.*)$/.exec(line)
        if (match !== null) {
          const depth = Math.min(2, Math.floor(match[1].length / 2))
          const indent = 28 + depth * 20
          const bodyFont = font(24)
          const wrapped = wrapText(ctx, cleanInline(match[2]), bodyFont, maxWidth - indent)
          const lineHeight = 38
          add({
            type: 'list',
            marker: '•',
            lines: wrapped,
            font: bodyFont,
            lineHeight,
            indent,
            color: IMG.ink,
            height: wrapped.length * lineHeight,
          })
          index++
          continue
        }

        match = /^(\s*)(\d+)[.)]\s+(.*)$/.exec(line)
        if (match !== null) {
          const indent = 28
          const bodyFont = font(24)
          const wrapped = wrapText(ctx, cleanInline(match[3]), bodyFont, maxWidth - indent)
          const lineHeight = 38
          add({
            type: 'list',
            marker: `${match[2]}.`,
            lines: wrapped,
            font: bodyFont,
            lineHeight,
            indent,
            color: IMG.ink,
            height: wrapped.length * lineHeight,
          })
          index++
          continue
        }

        match = /^\s*>\s?(.*)$/.exec(line)
        if (match !== null) {
          const bodyFont = font(24)
          const wrapped = wrapText(ctx, cleanInline(match[1]), bodyFont, maxWidth - 28)
          const lineHeight = 38
          add({
            type: 'quote',
            lines: wrapped,
            font: bodyFont,
            lineHeight,
            color: IMG.muted,
            height: Math.max(1, wrapped.length) * lineHeight,
          })
          index++
          continue
        }

        if (/^\s*\|.*\|\s*$/.test(line)) {
          if (/^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(line)) {
            index++
            continue
          }
          const tableFont = font(18, 400, true)
          const wrapped = wrapText(ctx, cleanInline(line).replace(/\s*\|\s*/g, '  |  '), tableFont, maxWidth)
          const lineHeight = 28
          add({
            type: 'table',
            lines: wrapped,
            font: tableFont,
            lineHeight,
            color: IMG.ink,
            height: Math.max(1, wrapped.length) * lineHeight,
          })
          index++
          continue
        }

        const bodyFont = font(24)
        const wrapped = wrapText(ctx, cleanInline(line), bodyFont, maxWidth)
        add({
          type: 'text',
          lines: wrapped,
          font: bodyFont,
          lineHeight: 38,
          padTop: 0,
          color: IMG.ink,
          height: wrapped.length * 38,
        })
        index++
      }

      return { blocks, height: cursor }
    }

    function roundedRect(ctx, x, y, width, height, radius) {
      const r = Math.min(radius, width / 2, height / 2)
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + width, y, x + width, y + height, r)
      ctx.arcTo(x + width, y + height, x, y + height, r)
      ctx.arcTo(x, y + height, x, y, r)
      ctx.arcTo(x, y, x + width, y, r)
      ctx.closePath()
    }

    function drawBlocks(ctx, layout, x, y, width) {
      for (const block of layout.blocks) {
        const top = y + block.top
        if (block.type === 'rule') {
          ctx.fillStyle = IMG.divider
          ctx.fillRect(x, top + 14, width, 1.5)
          continue
        }
        if (block.type === 'code') {
          roundedRect(ctx, x, top, width, block.boxHeight, 12)
          ctx.fillStyle = IMG.codeBg
          ctx.fill()
          ctx.strokeStyle = IMG.codeBorder
          ctx.lineWidth = 1.2
          ctx.stroke()
          ctx.font = block.font
          ctx.fillStyle = IMG.codeInk
          ctx.textBaseline = 'top'
          block.lines.forEach((line, lineIndex) => {
            ctx.fillText(line, x + block.pad, top + block.pad + lineIndex * block.lineHeight)
          })
          continue
        }
        if (block.type === 'quote') {
          ctx.fillStyle = IMG.userAccent
          ctx.globalAlpha = 0.55
          roundedRect(ctx, x, top, 3.5, block.height, 1.75)
          ctx.fill()
          ctx.globalAlpha = 1
          ctx.font = block.font
          ctx.fillStyle = block.color
          ctx.textBaseline = 'top'
          block.lines.forEach((line, lineIndex) => {
            ctx.fillText(line, x + 22, top + lineIndex * block.lineHeight)
          })
          continue
        }
        if (block.type === 'list') {
          ctx.font = block.font
          ctx.fillStyle = block.color
          ctx.textBaseline = 'top'
          if (block.marker === '•') {
            ctx.beginPath()
            ctx.arc(x + block.indent - 14, top + 14, 3.4, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillText(block.marker, x + block.indent - 28, top)
          }
          block.lines.forEach((line, lineIndex) => {
            ctx.fillText(line, x + block.indent, top + lineIndex * block.lineHeight)
          })
          continue
        }
        ctx.font = block.font
        ctx.fillStyle = block.type === 'table' ? IMG.muted : block.color
        ctx.textBaseline = 'top'
        const padTop = block.padTop ?? 0
        block.lines.forEach((line, lineIndex) => {
          ctx.fillText(line, x, top + padTop + lineIndex * block.lineHeight)
        })
      }
    }

    function formatMessageTime(time) {
      if (typeof time !== 'number' || !Number.isFinite(time)) return ''
      try {
        return new Intl.DateTimeFormat(undefined, {
          month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
        }).format(new Date(time))
      } catch {
        return ''
      }
    }

    function renderLongImage({ title, messages, date, labels }) {
      const measureCanvas = document.createElement('canvas')
      const measure = measureCanvas.getContext('2d')
      if (measure === null) return Promise.reject(new Error('Canvas is unavailable'))

      const width = IMG.width
      const margin = IMG.margin
      const contentWidth = width - margin * 2
      const innerWidth = contentWidth - IMG.cardPad * 2

      // Header layout
      let cursor = IMG.top
      const badgeFont = font(17, 600)
      measure.font = badgeFont
      const badgeWidth = Math.ceil(measure.measureText(labels.badge).width) + 34
      const badge = { y: cursor, width: badgeWidth, height: 34, text: labels.badge, font: badgeFont }
      cursor += badge.height + 26

      const titleFont = font(40, 700)
      const titleLines = wrapText(measure, title, titleFont, contentWidth)
      const titleHeight = titleLines.length * 54
      const titleTop = cursor
      cursor += titleHeight + 20

      const metaFont = font(20)
      const metaTop = cursor
      cursor += 26 + 22

      const dividerY = cursor
      cursor += 36

      // Message cards
      const cards = []
      for (let i = 0; i < messages.length; i++) {
        const message = messages[i]
        const pad = IMG.cardPad
        const blockLayout = layoutBlocks(measure, message.text, innerWidth)
        const roleTop = pad
        const bodyTop = roleTop + IMG.roleHeight + IMG.roleGap
        const cardHeight = pad * 2 + IMG.roleHeight + IMG.roleGap + blockLayout.height
        cards.push({
          message,
          cardY: cursor,
          cardHeight,
          roleTop,
          bodyTop,
          blocks: blockLayout,
        })
        cursor += cardHeight
        if (i < messages.length - 1) cursor += IMG.cardGap
      }

      cursor += 30
      const footerLineY = cursor
      cursor += 24
      const footerTop = cursor
      cursor += 26 + 38

      const height = cursor
      const scale = Math.min(2, 32000 / height)
      if (!Number.isFinite(scale) || scale < 0.75) {
        const error = new Error('The selected content is too long for one image')
        error.code = 'TOO_LONG'
        return Promise.reject(error)
      }

      const canvas = document.createElement('canvas')
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      const ctx = canvas.getContext('2d')
      if (ctx === null) return Promise.reject(new Error('Canvas is unavailable'))
      ctx.scale(scale, scale)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.textBaseline = 'top'

      // Background with a soft blue wash at the top.
      ctx.fillStyle = IMG.bg
      ctx.fillRect(0, 0, width, height)
      const wash = ctx.createLinearGradient(0, 0, 0, Math.min(420, height))
      wash.addColorStop(0, '#e9f1ff')
      wash.addColorStop(1, 'rgba(242, 245, 250, 0)')
      ctx.fillStyle = wash
      ctx.fillRect(0, 0, width, Math.min(420, height))

      // Badge
      roundedRect(ctx, margin, badge.y, badge.width, badge.height, 17)
      ctx.fillStyle = IMG.badgeBg
      ctx.fill()
      ctx.fillStyle = IMG.badgeInk
      ctx.beginPath()
      ctx.arc(margin + 16, badge.y + 17, 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.font = badge.font
      ctx.fillStyle = IMG.badgeInk
      ctx.fillText(badge.text, margin + 27, badge.y + 7)

      // Title
      ctx.font = titleFont
      ctx.fillStyle = IMG.ink
      titleLines.forEach((line, lineIndex) => {
        ctx.fillText(line, margin, titleTop + lineIndex * 54)
      })

      // Meta and divider
      ctx.font = metaFont
      ctx.fillStyle = IMG.muted
      ctx.fillText(labels.meta, margin, metaTop)
      ctx.fillStyle = IMG.divider
      ctx.fillRect(margin, dividerY, contentWidth, 1.5)

      // Cards
      for (const card of cards) {
        const isUser = card.message.role === 'user'
        const cardBg = isUser ? IMG.userBg : IMG.assistantBg
        const cardBorder = isUser ? IMG.userBorder : IMG.assistantBorder
        const accent = isUser ? IMG.userAccent : IMG.assistantAccent
        const x = margin
        const y = card.cardY
        const w = contentWidth
        const hgt = card.cardHeight

        roundedRect(ctx, x, y, w, hgt, IMG.radius)
        ctx.fillStyle = cardBg
        ctx.fill()

        // Accent rail, clipped to the card shape.
        ctx.save()
        roundedRect(ctx, x, y, w, hgt, IMG.radius)
        ctx.clip()
        ctx.fillStyle = accent
        ctx.fillRect(x, y, 5, hgt)
        ctx.restore()

        roundedRect(ctx, x, y, w, hgt, IMG.radius)
        ctx.strokeStyle = cardBorder
        ctx.lineWidth = 1.4
        ctx.stroke()

        // Role row
        const roleY = y + card.roleTop
        ctx.fillStyle = accent
        ctx.beginPath()
        ctx.arc(x + IMG.cardPad + 5, roleY + 14, 4.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.font = font(18, 700)
        ctx.fillStyle = accent
        ctx.fillText(isUser ? labels.user : labels.assistant, x + IMG.cardPad + 20, roleY + 3)

        const timeText = formatMessageTime(card.message.time)
        if (timeText !== '') {
          ctx.font = font(15)
          ctx.fillStyle = IMG.soft
          ctx.textAlign = 'right'
          ctx.fillText(timeText, x + w - IMG.cardPad, roleY + 6)
          ctx.textAlign = 'left'
        }

        // Body
        drawBlocks(ctx, card.blocks, x + IMG.cardPad, y + card.bodyTop, innerWidth)
      }

      // Footer
      ctx.fillStyle = IMG.divider
      ctx.fillRect(margin, footerLineY, contentWidth, 1.2)
      ctx.font = font(17)
      ctx.fillStyle = IMG.footer
      ctx.textAlign = 'center'
      ctx.fillText(labels.footer, width / 2, footerTop)
      ctx.textAlign = 'left'

      return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob === null) reject(new Error('Could not encode the image'))
          else resolve(blob)
        }, 'image/png')
      })
    }

    // ---------------------------------------------------------------------
    // React UI
    // ---------------------------------------------------------------------

    function DownloadIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': true,
        fill: 'none', stroke: 'currentColor', strokeWidth: 1.6,
        strokeLinecap: 'round', strokeLinejoin: 'round',
      },
        h('path', { d: 'M8 2.5v8.3' }),
        h('path', { d: 'm4.7 7.6 3.3 3.3 3.3-3.3' }),
        h('path', { d: 'M2.8 13.2h10.4' }),
      )
    }

    function CloseIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': true,
        fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round',
      },
        h('path', { d: 'm3.5 3.5 9 9' }),
        h('path', { d: 'm12.5 3.5-9 9' }),
      )
    }

    function ShareHeaderTrigger({ sessionId, controller, t }) {
      return h('button', {
        type: 'button',
        className: 'dsh-share-header-button',
        onClick: () => controller.open(sessionId),
        'aria-haspopup': 'dialog',
        'aria-label': t('button'),
        title: t('button.title'),
      },
        h(DownloadIcon),
        h('span', { className: 'dsh-share-header-label' }, t('button')),
      )
    }

    function ShareDialog({ controller, t }) {
      const state = useShareState(controller)
      const dialogRef = React.useRef(null)
      const lastFocus = React.useRef(null)
      const open = state.open

      React.useEffect(() => {
        if (!open) return undefined
        lastFocus.current = document.activeElement
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            if (!controller.get().busy) {
              event.preventDefault()
              event.stopPropagation()
              controller.close()
            }
            return
          }
          if (event.key !== 'Tab') return
          const root = dialogRef.current
          if (root === null) return
          const nodes = Array.from(root.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          )).filter(node => node.getClientRects().length > 0)
          if (nodes.length === 0) {
            event.preventDefault()
            return
          }
          const first = nodes[0]
          const last = nodes[nodes.length - 1]
          if (event.shiftKey && (document.activeElement === first || document.activeElement === root)) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown, true)
        const focusTimer = window.setTimeout(() => {
          if (dialogRef.current !== null) dialogRef.current.focus()
        }, 20)
        return () => {
          document.removeEventListener('keydown', onKeyDown, true)
          window.clearTimeout(focusTimer)
          const previous = lastFocus.current
          if (previous !== null && typeof previous.focus === 'function') {
            window.setTimeout(() => previous.focus(), 0)
          }
        }
      }, [open, controller])

      if (!open) return null

      const messages = state.messages
      const selectedCount = messages.reduce((count, message) => count + (state.selected[message.id] === true ? 1 : 0), 0)
      const allSelected = messages.length > 0 && selectedCount === messages.length
      const ready = state.status === 'ready'
      const busy = state.busy

      let leftStatus = ''
      let statusTone = 'muted'
      if (busy) {
        leftStatus = t('dialog.exporting')
      } else if (state.error === 'tooLong') {
        leftStatus = t('error.tooLong')
        statusTone = 'error'
      } else if (state.error === 'export') {
        leftStatus = t('error.export')
        statusTone = 'error'
      } else if (state.notice === 'exported') {
        leftStatus = t('success.exported')
        statusTone = 'success'
      }

      let body
      if (state.status === 'loading') {
        body = h('div', { className: 'dsh-share-state' },
          h('div', { className: 'dsh-share-spinner', 'aria-hidden': true }),
          h('div', null, t('dialog.loading')),
        )
      } else if (state.status === 'error') {
        body = h('div', { className: 'dsh-share-state' },
          h('div', { className: 'dsh-share-error' }, t('error.load')),
          h('button', {
            type: 'button',
            className: 'dsh-share-btn',
            onClick: () => controller.open(state.sessionId),
          }, t('dialog.retry')),
        )
      } else if (messages.length === 0) {
        body = h('div', { className: 'dsh-share-state' }, t('dialog.empty'))
      } else {
        body = h(React.Fragment, null,
          state.hintRecent
            ? h('div', { className: 'dsh-share-hint' }, t('dialog.hintRecent'))
            : null,
          h('div', { className: 'dsh-share-toolbar' },
            h('span', null, t('dialog.selected', { count: selectedCount })),
            h('div', { className: 'dsh-share-toolbar-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-share-linkbtn',
                disabled: busy || allSelected,
                onClick: () => controller.setAll(true),
              }, t('dialog.selectAll')),
              h('button', {
                type: 'button',
                className: 'dsh-share-linkbtn',
                disabled: busy || selectedCount === 0,
                onClick: () => controller.setAll(false),
              }, t('dialog.clear')),
            ),
          ),
          h('div', { className: 'dsh-share-list', role: 'group', 'aria-label': t('dialog.title') },
            messages.map((message, index) => h('label', {
              key: message.id,
              className: 'dsh-share-row',
            },
              h('input', {
                type: 'checkbox',
                className: 'dsh-share-check',
                checked: state.selected[message.id] === true,
                disabled: busy,
                onChange: event => controller.toggle(message.id, event.currentTarget.checked),
              }),
              h('span', { className: 'dsh-share-index', 'aria-hidden': true }, String(index + 1)),
              h('span', {
                className: `dsh-share-role ${message.role === 'user' ? 'dsh-share-role-user' : 'dsh-share-role-assistant'}`,
              }, message.role === 'user' ? t('role.user') : t('role.assistant')),
              h('span', { className: 'dsh-share-snippet' }, snippet(message.text)),
            )),
          ),
        )
      }

      const canExport = ready && selectedCount > 0 && !busy

      return h('div', {
        className: 'dsh-share-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget && !busy) controller.close()
        },
      },
        h('div', {
          className: 'dsh-share-dialog',
          ref: dialogRef,
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'dsh-share-dialog-title',
          'aria-describedby': 'dsh-share-dialog-desc',
          tabIndex: -1,
        },
          h('div', { className: 'dsh-share-head' },
            h('div', { className: 'dsh-share-head-text' },
              h('h2', { id: 'dsh-share-dialog-title', className: 'dsh-share-title' }, t('dialog.title')),
              h('p', { id: 'dsh-share-dialog-desc', className: 'dsh-share-desc' }, t('dialog.description')),
            ),
            h('button', {
              type: 'button',
              className: 'dsh-share-close',
              'aria-label': t('dialog.close'),
              title: t('dialog.close'),
              disabled: busy,
              onClick: () => controller.close(),
            }, h(CloseIcon)),
          ),
          body,
          h('div', { className: 'dsh-share-foot' },
            h('div', {
              className: 'dsh-share-foot-status',
              'data-tone': statusTone,
              role: 'status',
              'aria-live': 'polite',
            }, leftStatus),
            h('div', { className: 'dsh-share-foot-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-share-btn',
                disabled: busy,
                onClick: () => controller.close(),
              }, t('dialog.cancel')),
              state.error === 'tooLong'
                ? h('button', {
                    type: 'button',
                    className: 'dsh-share-btn',
                    disabled: busy,
                    onClick: () => controller.selectRecent(),
                  }, t('dialog.recent'))
                : null,
              h('button', {
                type: 'button',
                className: 'dsh-share-btn dsh-share-btn-primary',
                disabled: !canExport,
                onClick: () => { void controller.exportSelected() },
              }, busy ? t('dialog.exporting') : `${t('dialog.export')}${selectedCount > 0 ? ` (${selectedCount})` : ''}`),
            ),
          ),
        ),
      )
    }

    function snippet(text) {
      const flat = String(text).replace(/\s+/g, ' ').trim()
      return flat.length > 180 ? `${flat.slice(0, 180)}…` : flat
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-share: dictionaries')
        const t = ctx.locale.bind(NS)
        const controller = createShareController(
          (input, init) => window.fetch(input, init),
          t,
        )

        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.dshShare = 'true'
          style.textContent = CSS
          document.head.appendChild(style)
          return () => { style.remove() }
        }, 'dsh-share: styles')

        ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
          name: 'conversation.session.header.utilities',
          id: 'dsh-share-export-header',
          order: 10,
        }, props => h(ShareHeaderTrigger, { sessionId: props.sessionId, controller, t })))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'dsh-share-dialog',
        }, () => h(ShareDialog, { controller, t })))
      },
    }
  },
})
