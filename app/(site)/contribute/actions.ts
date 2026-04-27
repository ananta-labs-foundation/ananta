'use server'

/** When set, submissions POST as JSON to this URL (Slack webhook, Zapier, etc.). */
export type SignalSubmitResult =
  | { ok: true }
  | { ok: false; message: string }

function readCategories(formData: FormData): string[] {
  const raw = formData.getAll('categories')
  return raw.map((v) => String(v).trim()).filter(Boolean)
}

export async function submitContributeSignal(
  formData: FormData
): Promise<SignalSubmitResult> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const how = String(formData.get('how') ?? '').trim()
  const unique = String(formData.get('unique') ?? '').trim()
  const categories = readCategories(formData)

  if (!name) {
    return { ok: false, message: 'Please add your name.' }
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Please add a valid email.' }
  }
  if (!unique) {
    return {
      ok: false,
      message: 'Please share what part of the manifesto most resonates with you.',
    }
  }

  const payload = {
    name,
    email,
    how: how || undefined,
    unique,
    categories,
    source: 'contribute',
    submittedAt: new Date().toISOString(),
  }

  const webhook = process.env.CONTRIBUTE_SIGNAL_WEBHOOK_URL
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        cache: 'no-store',
      })
      if (!res.ok) {
        return {
          ok: false,
          message: 'Something went wrong delivering your signal. Try again shortly.',
        }
      }
    } catch {
      return {
        ok: false,
        message: 'Something went wrong delivering your signal. Try again shortly.',
      }
    }
  }

  return { ok: true }
}
