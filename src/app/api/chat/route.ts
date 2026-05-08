import { matchResponse } from './responses'

export const dynamic = 'force-dynamic'

function chunkContent(content: string, wordsPerChunk = 3): string[] {
  const chunks: string[] = []
  const lines = content.split('\n')

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line === '') {
      chunks.push('\n')
      continue
    }

    const words = line.split(' ')
    for (let j = 0; j < words.length; j += wordsPerChunk) {
      const slice = words.slice(j, j + wordsPerChunk).join(' ')
      const prefix = j === 0 && i > 0 ? '\n' : j > 0 ? ' ' : ''
      chunks.push(prefix + slice)
    }
  }

  return chunks
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function encode(event: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`)
}

export async function POST(request: Request) {
  const { message } = (await request.json()) as { message: string; fileRefs?: string[] }

  // Assume `matchResponse` as the LLM call that predicts the user intentions and return the structured output of type ServerResponse (/app/api/chat/responses.ts)
  const response = matchResponse(message)


  // assume `sleep` invocations as working - DB calls, Document processing etc

  const stream = new ReadableStream({
    async start(controller) {
      try {
        await sleep(response.baseDelay)

        if (response.hasProcessing && response.steps) {
          for (let i = 0; i < response.steps.length; i++) {
            controller.enqueue(encode({
              type: 'step',
              step: response.steps[i],
              index: i,
            }))

            // assume working - DB calls, Document processing etc
            await sleep(response.stepDelay)
          }

          if (response.summaryText) {
            controller.enqueue(encode({
              type: 'summary',
              text: response.summaryText,
              actionType: response.actionType,
            }))
            await sleep(500)
          }

          controller.enqueue(encode({
            type: 'result',
            content: response.content,
            actionType: response.actionType,
          }))
        } else {
          const chunks = chunkContent(response.content)
          for (const chunk of chunks) {
            controller.enqueue(encode({
              type: 'text-delta',
              delta: chunk,
            }))
            await sleep(30 + Math.random() * 30)
          }
          controller.enqueue(encode({
            type: 'result',
            actionType: response.actionType,
          }))
        }

        controller.enqueue(encode({ type: 'done' }))
        controller.close()
      } catch {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  })
}
