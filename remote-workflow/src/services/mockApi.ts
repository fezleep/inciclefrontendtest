export type Approval = {
  id: string
  title: string
  requester: string
}

let fakeData: Approval[] = Array.from({ length: 10000 }, (_, i) => ({
  id: String(i + 1),
  title: `Aprovação ${i + 1}`,
  requester: `User ${i + 1}`,
}))

export async function fetchApprovals(): Promise<Approval[]> {
  await delay(300)
  return [...fakeData]
}

export async function approve(id: string) {
  await delay(500)

  if (Math.random() < 0.3) {
    const error = new Error('Conflict') as Error & { status?: number }
    error.status = 409
    throw error
  }

  fakeData = fakeData.filter(item => item.id !== id)
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}