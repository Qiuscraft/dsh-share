window.__ModuleLoader__.load({
  id: 'dsh-share',
  factory(require) {
    const React = require('react')
    const { createRoot } = require('react-dom/client')
    const { MarkdownText, extractMarkdownPlainText } = require('@deepseek-ai/dsh-client-ui-primitives/client')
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
      'markdown.copy': '复制',
      'markdown.copied': '已复制',
      'markdown.code': '代码',
      'markdown.wrap': '自动换行',
      'markdown.unwrap': '取消换行',
      'markdown.footnotes': '脚注',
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
      'markdown.copy': 'Copy',
      'markdown.copied': 'Copied',
      'markdown.code': 'Code',
      'markdown.wrap': 'Wrap lines',
      'markdown.unwrap': 'Do not wrap',
      'markdown.footnotes': 'Footnotes',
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
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
  -webkit-backdrop-filter: var(--dsw-mask-blur, blur(8px));
  backdrop-filter: var(--dsw-mask-blur, blur(8px));
  animation: dsh-share-fade .18s cubic-bezier(.22, 1, .36, 1);
}
.dsh-share-dialog {
  width: min(720px, 100%);
  max-height: min(86vh, 820px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 0;
  border-radius: var(--dsw-radius-panel, 28px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent, 0 24px 64px rgba(0, 0, 0, .18));
  outline: none;
  animation: dsh-share-dialog-in .18s cubic-bezier(.22, 1, .36, 1);
}
@keyframes dsh-share-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes dsh-share-dialog-in {
  from { opacity: 0; transform: translateY(6px) scale(.99); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.dsh-share-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px 24px 14px;
}
.dsh-share-head-text {
  flex: 1;
  min-width: 0;
}
.dsh-share-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: -.01em;
}
.dsh-share-desc {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}
.dsh-share-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin: 0 -2px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background-color .15s ease, color .15s ease;
}
.dsh-share-close:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-share-close:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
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
  font-size: 13px;
  line-height: 20px;
}
.dsh-share-count {
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}
.dsh-share-hint {
  margin: 0 24px 10px;
  padding: 8px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4176e6) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}
.dsh-share-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}
.dsh-share-linkbtn {
  height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: background-color .15s ease, color .15s ease;
}
.dsh-share-linkbtn:hover:not(:disabled) {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-share-linkbtn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}
.dsh-share-linkbtn:disabled {
  opacity: .38;
  cursor: default;
}
.dsh-share-list {
  flex: 1;
  min-height: 160px;
  overflow: auto;
  padding: 4px 12px 8px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  overscroll-behavior: contain;
}
.dsh-share-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
}
.dsh-share-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-share-check {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 3px 0 0;
  accent-color: var(--dsw-alias-button-primary-fill);
  cursor: pointer;
}
.dsh-share-row-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dsh-share-row-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  font-size: 13px;
  line-height: 18px;
}
.dsh-share-role {
  flex: none;
  font-weight: 600;
}
.dsh-share-role.is-user {
  color: var(--dsw-alias-state-business-primary, #4176e6);
}
.dsh-share-role.is-assistant {
  color: var(--dsw-alias-label-primary);
}
.dsh-share-time {
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dsh-share-snippet {
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  line-height: 22px;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.dsh-share-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 220px;
  padding: 24px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  text-align: center;
}
.dsh-share-error {
  color: var(--dsw-alias-state-error-primary);
}
.dsh-share-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--dsw-alias-border-l2);
  border-top-color: var(--dsw-alias-label-primary);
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
  padding: 16px 24px 20px;
}
.dsh-share-foot-status {
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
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
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--dsw-radius-md, 12px);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color .15s ease;
}
.dsh-share-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-share-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.dsh-share-btn:disabled {
  opacity: .4;
  cursor: default;
}
.dsh-share-btn-primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}
.dsh-share-btn-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover);
}
@media (pointer: coarse) {
  .dsh-share-close { width: 36px; height: 36px; }
  .dsh-share-row { padding: 12px; }
  .dsh-share-btn { height: 40px; }
}
@media (max-width: 600px) {
  .dsh-share-backdrop { padding: 12px; }
  .dsh-share-dialog { max-height: 90vh; max-height: 90dvh; border-radius: 24px; }
  .dsh-share-head { padding: 20px 18px 12px; }
  .dsh-share-hint { margin: 0 18px 8px; }
  .dsh-share-toolbar { padding: 0 18px 8px; }
  .dsh-share-list { padding: 4px 6px 6px; }
  .dsh-share-foot { padding: 12px 18px 16px; flex-wrap: wrap; gap: 10px 16px; }
  .dsh-share-foot-actions { width: 100%; justify-content: flex-end; flex-wrap: wrap; }
  .dsh-share-header-button { width: 28px; min-width: 28px; padding: 0; }
  .dsh-share-header-label { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-share-spinner { animation-duration: 2.4s; }
  .dsh-share-header-button { transition: none; }
  .dsh-share-backdrop, .dsh-share-dialog { animation: none; }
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
              allMessages: current.messages,
              sessionId: current.sessionId,
              labels: {
                badge: t('image.badge'),
                meta: t('image.meta', { count: messages.length, date }),
                footer: t('image.footer'),
                user: t('role.user'),
                assistant: t('role.assistant'),
              },
              markdown: markdownLabels(t),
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
    // DOM long-image renderer
    // ---------------------------------------------------------------------

    const EXPORT_WIDTH = 900
    const EXPORT_MAX_SCALE = 2
    const EXPORT_MAX_HEIGHT = 32000
    const EXPORT_MIN_SCALE = 0.75

    const STAGE_CSS = `
.dsh-share-stage-host {
  position: fixed;
  top: 0;
  left: 0;
  z-index: -1;
  width: 900px;
  opacity: 0;
  pointer-events: none;
}
.dsh-share-stage {
  box-sizing: border-box;
  width: 900px;
  padding: 54px 44px 60px;
  background:
    linear-gradient(180deg, #e9f1ff 0, rgba(242, 245, 250, 0) 420px),
    #f2f5fa;
  color: #172033;
  font-family: "Segoe UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Noto Sans CJK SC", sans-serif;
  font-size: 16px;
  line-height: 1.5;
  text-align: left;
}
.dsh-share-stage * { box-sizing: border-box; }
.dsh-share-image-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  border-radius: 17px;
  background: #e3edff;
  color: #1e56bd;
  font-size: 17px;
  font-weight: 600;
  line-height: 22px;
}
.dsh-share-image-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
.dsh-share-image-title {
  margin: 26px 0 20px;
  color: #172033;
  font-size: 40px;
  font-weight: 700;
  line-height: 54px;
  overflow-wrap: anywhere;
}
.dsh-share-image-meta {
  margin: 0 0 22px;
  color: #5d6a7c;
  font-size: 20px;
  line-height: 26px;
}
.dsh-share-image-divider {
  height: 1.5px;
  background: #d5dde9;
}
.dsh-share-image-divider.is-body { margin: 0 0 36px; }
.dsh-share-image-divider.is-footer { margin: 30px 0 24px; }
.dsh-share-card {
  position: relative;
  margin: 0 0 24px;
  padding: 28px;
  border: 1.4px solid #dce3ec;
  border-radius: 20px;
  background: #ffffff;
  overflow: hidden;
}
.dsh-share-card:last-of-type { margin-bottom: 0; }
.dsh-share-card.is-user {
  border-color: #d3e2ff;
  background: #f0f6ff;
  --dsh-share-accent: #2f6fe4;
}
.dsh-share-card.is-assistant { --dsh-share-accent: #1f2937; }
.dsh-share-card::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 5px;
  background: var(--dsh-share-accent);
}
.dsh-share-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 30px;
  margin-bottom: 14px;
}
.dsh-share-role {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--dsh-share-accent);
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  white-space: nowrap;
}
.dsh-share-role-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: currentColor;
}
.dsh-share-time {
  color: #8a95a5;
  font-size: 15px;
  line-height: 20px;
  white-space: nowrap;
}
.dsh-share-content { min-width: 0; }
.dsh-share-content > div > :first-child { margin-top: 0; }
.dsh-share-content > div > :last-child { margin-bottom: 0; }
.dsh-share-plain {
  margin: 0;
  color: var(--dsw-alias-label-primary, #172033);
  font: var(--dsw-font-markdown-base, 14px/24px "Segoe UI", "Microsoft YaHei", sans-serif);
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.dsh-share-image-footer {
  color: #7c8798;
  font-size: 17px;
  line-height: 26px;
  text-align: center;
}
`

    function nextFrame() {
      return new Promise(resolve => requestAnimationFrame(() => resolve()))
    }

    function markdownLabels(t) {
      return {
        code: {
          copyLabel: t('markdown.copy'),
          copiedLabel: t('markdown.copied'),
          toolbarLabels: {
            codeLabel: t('markdown.code'),
            wrapLabel: t('markdown.wrap'),
            unwrapLabel: t('markdown.unwrap'),
          },
        },
        footnotes: t('markdown.footnotes'),
      }
    }

    // Same local-image rule as the conversation Markdown: an absolute local
    // image path resolves through the Host file route; everything else stays
    // inert. Relative paths would need the Session workspace, which this
    // export does not carry.
    function localPathMediaUrl(value) {
      try {
        const base = document.baseURI
        if (!/^https?:/u.test(base)) return undefined
        const path = decodeURIComponent(String(value).split(/[?#]/u)[0] ?? '')
        if (!/^(?:[A-Za-z]:[\\/]|[\\/])/u.test(path)) return undefined
        if (/^[/\\]{2}/u.test(path) || /[\u0000-\u001f\u007f]/u.test(path)) return undefined
        return new URL(`api/file?path=${encodeURIComponent(path)}`, base).href
      } catch {
        return undefined
      }
    }

    function buildStage({ title, messages, labels, markdown }) {
      const pathImages = { resolve: localPathMediaUrl }
      return h('div', { className: 'dsh-share-stage' },
        h('div', { className: 'dsh-share-image-badge' },
          h('span', { className: 'dsh-share-image-badge-dot' }),
          labels.badge,
        ),
        h('h1', { className: 'dsh-share-image-title' }, title),
        h('div', { className: 'dsh-share-image-meta' }, labels.meta),
        h('div', { className: 'dsh-share-image-divider is-body' }),
        messages.map((message) => {
          const isUser = message.role === 'user'
          const time = formatMessageTime(message.time)
          return h('article', {
            key: message.id,
            className: `dsh-share-card ${isUser ? 'is-user' : 'is-assistant'}`,
          },
            h('div', { className: 'dsh-share-card-head' },
              h('span', { className: 'dsh-share-role' },
                h('span', { className: 'dsh-share-role-dot' }),
                isUser ? labels.user : labels.assistant,
              ),
              time === '' ? null : h('span', { className: 'dsh-share-time' }, time),
            ),
            h('div', { className: 'dsh-share-content' },
              isUser
                ? h('div', { className: 'dsh-share-plain' }, message.text)
                : h(MarkdownText, {
                    text: message.text,
                    streaming: false,
                    labels: markdown,
                    pathImages,
                  }),
            ),
          )
        }),
        h('div', { className: 'dsh-share-image-divider is-footer' }),
        h('div', { className: 'dsh-share-image-footer' }, labels.footer),
      )
    }

    function waitForImages(root) {
      const images = Array.from(root.querySelectorAll('img'))
      const pending = images.filter(image => !image.complete)
      if (pending.length === 0) return Promise.resolve()
      return new Promise((resolve) => {
        let remaining = pending.length
        const timer = setTimeout(resolve, 5000)
        const settle = () => {
          remaining -= 1
          if (remaining > 0) return
          clearTimeout(timer)
          resolve()
        }
        for (const image of pending) {
          image.addEventListener('load', settle, { once: true })
          image.addEventListener('error', settle, { once: true })
        }
      })
    }

    async function waitForCodeHighlight(stage) {
      if (stage.querySelector('pre') === null) return
      const deadline = performance.now() + 2500
      let last = -1
      let stable = 0
      while (performance.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 100))
        const count = stage.querySelectorAll('pre.shiki').length
        if (count === last) {
          stable += 1
          if (stable >= 2) return
        } else {
          last = count
          stable = 0
        }
      }
    }

    // The conversation's code highlighting and lazy images activate when
    // they enter the viewport. Slide the hidden stage through the viewport so
    // the whole selected conversation is authored exactly as Chat shows it.
    async function settleStage(host, stage) {
      const viewport = Math.max(300, window.innerHeight || 800)
      const step = Math.max(200, Math.floor(viewport * 0.8))
      const total = stage.scrollHeight
      for (let offset = 0; offset < total; offset += step) {
        host.style.transform = `translateY(-${offset}px)`
        await nextFrame()
        await nextFrame()
      }
      host.style.transform = ''
      await nextFrame()
      try { await document.fonts.ready } catch {}
      await waitForImages(stage)
      await waitForCodeHighlight(stage)
      await nextFrame()
      await nextFrame()
    }

    function collectPageCss() {
      const parts = []
      const sheets = [
        ...Array.from(document.styleSheets),
        ...Array.from(document.adoptedStyleSheets ?? []),
      ]
      for (const sheet of sheets) {
        let rules
        try {
          rules = sheet.cssRules
        } catch {
          continue
        }
        for (const rule of Array.from(rules)) parts.push(rule.cssText)
      }
      return parts.join('\n')
        // An SVG image cannot load external resources; any leftover reference
        // would also taint the rasterizing canvas. System fonts still apply.
        .replace(/@font-face\s*\{[^}]*\}/gi, '')
        .replace(/url\(\s*(['"]?)(?!data:)[^)]*\)/gi, 'none')
    }

    function copyAttributes(source, target, omit = []) {
      for (const attribute of Array.from(source.attributes)) {
        if (attribute.name === 'style' || omit.includes(attribute.name)) continue
        try {
          target.setAttribute(attribute.name, attribute.value)
        } catch {}
      }
    }

    function customProperties(element) {
      const computed = getComputedStyle(element)
      const parts = []
      for (let index = 0; index < computed.length; index++) {
        const name = computed[index]
        if (name.startsWith('--')) parts.push(`${name}:${computed.getPropertyValue(name)}`)
      }
      return parts.join(';')
    }

    function blobToDataUrl(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result))
        reader.onerror = () => reject(reader.error ?? new Error('Could not read image data'))
        reader.readAsDataURL(blob)
      })
    }

    function imageToDataUrl(image) {
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const context = canvas.getContext('2d')
      if (context === null) throw new Error('Canvas is unavailable')
      context.drawImage(image, 0, 0)
      return canvas.toDataURL('image/png')
    }

    // An SVG image cannot fetch external resources, so inline every image.
    async function inlineImages(stage, clone) {
      const cloneImages = Array.from(clone.querySelectorAll('img'))
      const liveImages = Array.from(stage.querySelectorAll('img'))
      await Promise.all(cloneImages.map(async (image, index) => {
        const source = image.getAttribute('src') ?? ''
        if (source.startsWith('data:')) return
        const live = liveImages[index]
        try {
          if (live !== undefined && live.complete && live.naturalWidth > 0) {
            image.setAttribute('src', imageToDataUrl(live))
            return
          }
        } catch {}
        try {
          const response = await fetch(live?.currentSrc || source, { credentials: 'same-origin' })
          if (!response.ok) throw new Error(`HTTP ${response.status}`)
          image.setAttribute('src', await blobToDataUrl(await response.blob()))
          return
        } catch {}
        const fallback = document.createElement('span')
        fallback.textContent = image.getAttribute('alt') ?? ''
        image.replaceWith(fallback)
      }))
    }

    function buildSvg(stageClone, css, width, height, scale) {
      const SVG_NS = 'http://www.w3.org/2000/svg'
      const XHTML_NS = 'http://www.w3.org/1999/xhtml'
      const svg = document.createElementNS(SVG_NS, 'svg')
      svg.setAttribute('xmlns', SVG_NS)
      svg.setAttribute('width', String(Math.round(width * scale)))
      svg.setAttribute('height', String(Math.round(height * scale)))
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
      const foreign = document.createElementNS(SVG_NS, 'foreignObject')
      foreign.setAttribute('x', '0')
      foreign.setAttribute('y', '0')
      foreign.setAttribute('width', '100%')
      foreign.setAttribute('height', '100%')
      const html = document.createElementNS(XHTML_NS, 'html')
      copyAttributes(document.documentElement, html)
      const head = document.createElementNS(XHTML_NS, 'head')
      const style = document.createElementNS(XHTML_NS, 'style')
      style.textContent = css
      head.appendChild(style)
      const body = document.createElementNS(XHTML_NS, 'body')
      copyAttributes(document.body, body, ['data-ds-dark-theme'])
      // The exported image keeps the light palette, independent of the
      // current page theme, so the fixed-light card design stays readable.
      body.style.cssText = [
        document.body.style.cssText,
        customProperties(document.documentElement),
        'margin:0',
        'color-scheme:light',
      ].filter(part => part !== '').join(';')
      const sprite = document.querySelector('[data-dsh-icon-sprite]')
      if (sprite !== null) body.appendChild(sprite.cloneNode(true))
      body.appendChild(stageClone)
      html.appendChild(head)
      html.appendChild(body)
      foreign.appendChild(html)
      svg.appendChild(foreign)
      return new XMLSerializer().serializeToString(svg)
    }

    async function captureStage(stage) {
      const rect = stage.getBoundingClientRect()
      const width = Math.ceil(rect.width)
      const height = Math.ceil(rect.height)
      const scale = Math.min(EXPORT_MAX_SCALE, EXPORT_MAX_HEIGHT / Math.max(1, height))
      if (!Number.isFinite(scale) || scale < EXPORT_MIN_SCALE) {
        const error = new Error('The selected content is too long for one image')
        error.code = 'TOO_LONG'
        throw error
      }
      const css = collectPageCss()
      const clone = stage.cloneNode(true)
      await inlineImages(stage, clone)
      const markup = buildSvg(clone, css, width, height, scale)
      // A blob: SVG with foreignObject taints the canvas in Chromium; a data:
      // SVG does not, so encode the self-contained document as base64.
      const bytes = new TextEncoder().encode(markup)
      let binary = ''
      for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
      }
      const image = new Image()
      image.decoding = 'sync'
      await new Promise((resolve, reject) => {
        image.onload = () => resolve()
        image.onerror = () => reject(new Error('Could not rasterize the exported document'))
        image.src = `data:image/svg+xml;base64,${btoa(binary)}`
      })
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      const context = canvas.getContext('2d')
      if (context === null) throw new Error('Canvas is unavailable')
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      return await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob === null) reject(new Error('Could not encode the image'))
          else resolve(blob)
        }, 'image/png')
      })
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

    function findChatFlow(sessionId) {
      if (typeof sessionId !== 'string' || sessionId === '') return null
      let scope = null
      try {
        scope = document.querySelector(`[data-conversation-session="${window.CSS.escape(sessionId)}"]`)
      } catch {
        return null
      }
      if (scope === null) return null
      const root = scope.querySelector('[data-chat-following-tail]') ?? scope
      return root.querySelector('[data-chat-flow]')
    }

    function directChatRows(flow) {
      return Array.from(flow.querySelectorAll('[data-chat-flow-kind]'))
        .filter(row => row.closest('[data-chat-flow]') === flow)
    }

    function isExportMessageRow(row) {
      const kind = row.getAttribute('data-chat-flow-kind')
      if (kind === 'user') return true
      return kind === 'assistant-step' && row.getAttribute('data-chat-group-part') === 'response'
    }

    function normalizedPlain(text) {
      let value = String(text)
      try {
        value = extractMarkdownPlainText(value)
      } catch {}
      return value.replace(/\s+/gu, '')
    }

    function mapChatRows(messages, rows) {
      const candidates = rows.filter(isExportMessageRow)
      if (candidates.length === messages.length) {
        let aligned = true
        for (let index = 0; index < messages.length; index++) {
          const wantsUser = messages[index].role === 'user'
          const isUser = candidates[index].getAttribute('data-chat-flow-kind') === 'user'
          if (wantsUser !== isUser) {
            aligned = false
            break
          }
        }
        if (aligned) return candidates
      }
      const mapped = []
      let cursor = 0
      for (const message of messages) {
        const wantsUser = message.role === 'user'
        const probe = normalizedPlain(message.text).slice(0, 24)
        let found = -1
        for (let index = cursor; index < candidates.length; index++) {
          const row = candidates[index]
          const isUser = row.getAttribute('data-chat-flow-kind') === 'user'
          if (wantsUser !== isUser) continue
          if (probe !== '' && !(row.innerText ?? '').replace(/\s+/gu, '').includes(probe)) continue
          found = index
          break
        }
        if (found < 0) return null
        mapped.push(candidates[found])
        cursor = found + 1
      }
      return mapped
    }

    function chatLayoutProperties(element) {
      const computed = getComputedStyle(element)
      const parts = []
      for (let index = 0; index < computed.length; index++) {
        const name = computed[index]
        if (!/^--dsh-(?:chat|content|code|composer|conversation|font)/u.test(name)) continue
        parts.push(`${name}:${computed.getPropertyValue(name)}`)
      }
      return parts.join(';')
    }

    function buildChatStage({ sessionId, messages, allMessages }) {
      const flow = findChatFlow(sessionId)
      if (flow === null) return null
      const rows = directChatRows(flow)
      const candidates = Array.isArray(allMessages) && allMessages.length > 0 ? allMessages : messages
      const mappedAll = mapChatRows(candidates, rows)
      if (mappedAll === null) return null
      const selected = new Set(messages.map(message => message.id))
      const mapped = candidates
        .map((message, index) => selected.has(message.id) ? mappedAll[index] : null)
        .filter(row => row !== null)
      if (mapped.length === 0) return null
      const first = rows.indexOf(mapped[0])
      const last = rows.indexOf(mapped[mapped.length - 1])
      if (first < 0 || last < first) return null
      const included = new Set(mapped)
      for (let index = first; index <= last; index++) {
        if (rows[index].getAttribute('data-chat-flow-kind') === 'question-reply') included.add(rows[index])
      }
      const scroll = flow.parentElement
      if (scroll === null) return null
      const width = Math.max(600, Math.round(scroll.getBoundingClientRect().width))
      const stage = document.createElement('div')
      stage.className = 'dsh-share-chat-stage'
      stage.style.cssText = `width:${width}px;background:var(--dsw-alias-bg-base, #fff);${chatLayoutProperties(scroll)}`
      const scrollClone = scroll.cloneNode(false)
      scrollClone.removeAttribute('tabindex')
      scrollClone.style.cssText = [
        scrollClone.getAttribute('style') ?? '',
        'overflow:visible',
        'height:auto',
        'min-height:0',
        'max-height:none',
        'flex:0 0 auto',
      ].filter(part => part !== '').join(';')
      const flowClone = flow.cloneNode(false)
      for (const row of rows) {
        if (!included.has(row)) continue
        flowClone.appendChild(row.cloneNode(true))
      }
      scrollClone.appendChild(flowClone)
      stage.appendChild(scrollClone)
      for (const image of Array.from(stage.querySelectorAll('img'))) image.loading = 'eager'
      return stage
    }

    async function renderLongImage({ title, messages, allMessages, labels, markdown, sessionId }) {
      const chatStage = buildChatStage({ sessionId, messages, allMessages })
      if (chatStage !== null) {
        const host = document.createElement('div')
        host.className = 'dsh-share-stage-host'
        host.setAttribute('aria-hidden', 'true')
        host.appendChild(chatStage)
        document.body.appendChild(host)
        try {
          await nextFrame()
          await nextFrame()
          try { await document.fonts.ready } catch {}
          await waitForImages(chatStage)
          await nextFrame()
          return await captureStage(chatStage)
        } finally {
          host.remove()
        }
      }
      const host = document.createElement('div')
      host.className = 'dsh-share-stage-host'
      host.setAttribute('aria-hidden', 'true')
      document.body.appendChild(host)
      const root = createRoot(host)
      try {
        root.render(buildStage({ title, messages, labels, markdown }))
        let stage = null
        for (let attempt = 0; attempt < 60 && stage === null; attempt++) {
          await nextFrame()
          stage = host.querySelector('.dsh-share-stage')
        }
        if (stage === null) throw new Error('The export stage did not render')
        await settleStage(host, stage)
        return await captureStage(stage)
      } finally {
        root.unmount()
        host.remove()
      }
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
            h('span', { className: 'dsh-share-count' }, t('dialog.selected', { count: selectedCount })),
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
            messages.map((message) => {
              const isUser = message.role === 'user'
              const time = formatMessageTime(message.time)
              return h('label', {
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
                h('span', { className: 'dsh-share-row-body' },
                  h('span', { className: 'dsh-share-row-meta' },
                    h('span', {
                      className: `dsh-share-role ${isUser ? 'is-user' : 'is-assistant'}`,
                    }, isUser ? t('role.user') : t('role.assistant')),
                    time === '' ? null : h('span', { className: 'dsh-share-time' }, time),
                  ),
                  h('span', { className: 'dsh-share-snippet' }, snippet(message.text)),
                ),
              )
            }),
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
          style.textContent = CSS + STAGE_CSS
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
