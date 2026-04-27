'use server'

export type WaitlistResult =
  | { ok: true }
  | { ok: false; message: string }

export async function submitAtelierWaitlist(
  formData: FormData
): Promise<WaitlistResult> {
  const email = String(formData.get('email') ?? '').trim()
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Please add a valid email.' }
  }

  const webhook =
    process.env.ATELIER_WAITLIST_WEBHOOK_URL ??
    process.env.CONTRIBUTE_SIGNAL_WEBHOOK_URL

  if (webhook) {
    const payload = {
      email,
      source: 'atelier-waitlist',
      submittedAt: new Date().toISOString(),
    }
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
          message: 'Something went wrong. Try again shortly.',
        }
      }
    } catch {
      return {
        ok: false,
        message: 'Something went wrong. Try again shortly.',
      }
    }
  }

  return { ok: true }
}
