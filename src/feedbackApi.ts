const API = 'https://django-backend-production-3e84.up.railway.app'

export type FeedbackOption = { id: number; title: string; description: string }

export type SubmitResult = 'ok' | 'rate_limited' | 'stale_choices' | 'error'

export async function getFeedbackOptions(): Promise<FeedbackOption[]> {
  const res = await fetch(`${API}/api/feedback/options/`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`options ${res.status}`)
  return res.json()
}

export async function submitFeedback(choices: number[], comment: string): Promise<SubmitResult> {
  const res = await fetch(`${API}/api/feedback/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ choices, comment: comment.trim() }),
  })
  if (res.status === 201) return 'ok'
  if (res.status === 429) return 'rate_limited'
  if (res.status === 400) {
    const errors = await res.json()
    if (errors.choices) return 'stale_choices'
  }
  return 'error'
}
