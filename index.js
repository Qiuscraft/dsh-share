/**
 * Host half of the conversation image export plugin.
 *
 * Registers one authenticated read-only route that returns the selected
 * session's user and assistant messages in log order. The browser half does
 * the image rendering, so no files are written on the host.
 */

export const inject = ['connection']

const MESSAGES_ROUTE = '/api/session.share.messages'

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  ctx.connection.fetch.register({
    path: MESSAGES_ROUTE,
    methods: ['GET'],
    requestBody: 'buffered',
    fetch: request => messagesResponse(ctx, request),
  })
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {Request} request
 * @returns {Promise<Response>}
 */
async function messagesResponse(ctx, request) {
  const sessionId = new URL(request.url).searchParams.get('sessionId')
  if (sessionId === null || sessionId.length === 0) {
    return json({ error: 'missing sessionId query parameter' }, 400)
  }

  const sessionQuery = ctx.get('sessionQuery')
  if (sessionQuery === undefined) {
    return json({ error: 'session query service is unavailable' }, 500)
  }

  try {
    request.signal.throwIfAborted()
    const snapshot = await sessionQuery.readSession(sessionId)
    request.signal.throwIfAborted()
    return json(buildPayload(snapshot.events))
  } catch (error) {
    request.signal.throwIfAborted()
    if (isSessionNotFound(error)) return json({ error: 'session not found' }, 404)
    // Do not leak host paths or storage details into the browser.
    return json({ error: 'could not read the stored session' }, 500)
  }
}

/**
 * Project the committed log into the two roles a reader sees in the chat.
 * Tool calls, tool results, reasoning, system prompts, and non-user injected
 * context are intentionally left out of the image.
 *
 * @param {readonly any[]} events
 */
export function buildPayload(events) {
  const title = latestTitle(events)
  const messages = []

  for (const event of events) {
    if (event === null || typeof event !== 'object') continue
    if (event.surfaceOp !== 'append') continue

    if (event.type === 'user/message' && event.data?.source?.kind === 'user') {
      const text = visibleContent(event.data.content)
      if (text.trim() === '') continue
      messages.push({
        id: `u-${String(event.seq)}`,
        role: 'user',
        text,
        time: typeof event.time === 'number' ? event.time : null,
      })
      continue
    }

    if (event.type === 'assistant/message') {
      const text = visibleContent(event.data?.message?.content)
      if (text.trim() === '') continue
      messages.push({
        id: `a-${String(event.seq)}`,
        role: 'assistant',
        text,
        time: typeof event.time === 'number' ? event.time : null,
      })
    }
  }

  return { title, messages }
}

/** @param {readonly any[]} events */
function latestTitle(events) {
  let title = ''
  for (const event of events) {
    if (event?.type === 'session/title' && typeof event.data?.title === 'string') {
      const normalized = event.data.title.replace(/\s+/gu, ' ').trim()
      if (normalized !== '') title = normalized
    }
  }
  return title
}

/** @param {unknown} content */
function visibleContent(content) {
  if (!Array.isArray(content)) return ''
  const parts = []
  for (const block of content) {
    if (block === null || typeof block !== 'object') continue
    if (block.type === 'text' && typeof block.text === 'string' && block.text !== '') {
      parts.push(block.text)
      continue
    }
    if (block.type === 'image') {
      parts.push(`[图片：${attachmentName(block.attachment?.name) ?? '附件'}]`)
      continue
    }
    if (block.type === 'file') {
      parts.push(`[文件：${attachmentName(block.attachment?.name) ?? '附件'}]`)
    }
  }
  return parts.join('\n\n')
}

/** @param {unknown} name */
function attachmentName(name) {
  return typeof name === 'string' && name.trim() !== '' ? name.trim() : null
}

/** @param {unknown} error */
function isSessionNotFound(error) {
  return error instanceof Error && 'code' in error && error.code === 'SESSION_QUERY_SESSION_NOT_FOUND'
}

/**
 * @param {unknown} value
 * @param {number} status
 */
function json(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}
