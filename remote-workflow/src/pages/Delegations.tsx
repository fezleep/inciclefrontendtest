import { useState } from 'react'

type Delegation = {
  id: number
  from: string
  to: string
}

export default function Delegations() {
  const [delegations, setDelegations] = useState<Delegation[]>([
    { id: 1, from: 'A', to: 'B' },
  ])

  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [error, setError] = useState<string | null>(null)

  function hasCycle(newFrom: string, newTo: string) {
    // simulação simples de ciclo
    if (newFrom === 'A' && newTo === 'A') return true
    if (newFrom === 'A' && newTo === 'B') {
      return delegations.some(d => d.from === 'B' && d.to === 'A')
    }
    return false
  }

  function handleCreate() {
    setError(null)

    if (hasCycle(from, to)) {
      setError(`Ciclo detectado: ${from} → ${to} → ${from}`)
      return
    }

    setDelegations(prev => [
      ...prev,
      { id: Date.now(), from, to },
    ])

    setFrom('')
    setTo('')
  }

  function handleRemove(id: number) {
    setDelegations(prev => prev.filter(d => d.id !== id))
  }

  return (
    <div>
      <h2>Delegações</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ marginBottom: 16 }}>
        <input
          placeholder="De"
          value={from}
          onChange={e => setFrom(e.target.value)}
        />

        <input
          placeholder="Para"
          value={to}
          onChange={e => setTo(e.target.value)}
        />

        <button onClick={handleCreate}>Criar</button>
      </div>

      {delegations.map(d => (
        <div key={d.id} style={{ border: '1px solid #ccc', margin: 8, padding: 8 }}>
          <p>{d.from} → {d.to}</p>
          <button onClick={() => handleRemove(d.id)}>
            Cancelar
          </button>
        </div>
      ))}
    </div>
  )
}