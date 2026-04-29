import { FixedSizeList as List } from 'react-window'
import { useEffect, useState } from 'react'
import { fetchApprovals, approve, type Approval } from '../services/mockApi'

const channel = new BroadcastChannel('inbox')

export default function Inbox() {
  const [items, setItems] = useState<Approval[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchApprovals().then(setItems)

    const interval = setInterval(() => {
      fetchApprovals().then(setItems)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    channel.onmessage = event => {
      if (event.data.type === 'APPROVED') {
        setItems(items => items.filter(i => i.id !== event.data.id))
      }
    }

    return () => {
      channel.onmessage = null
    }
  }, [])

  async function handleApprove(item: Approval) {
    setError(null)

    let prevItems: Approval[] = []

    setItems(current => {
      prevItems = current
      return current.filter(i => i.id !== item.id)
    })

    try {
      await approve(item.id)

      channel.postMessage({ type: 'APPROVED', id: item.id })
    } catch (err: any) {
      if (err.status === 409) {
        setError('Esse item já foi aprovado por outro usuário')
        return
      }

      setItems(prevItems)
      setError('Erro ao aprovar')
    }
  }

  return (
  <div className="page">
    <div className="page-header">
      <h2>Inbox</h2>
    </div>

    <div className="actions">
      <a href="/instances/new">Criar nova instância</a>
      <a href="/delegations">Ver delegações</a>
    </div>

    {error && <p className="error">{error}</p>}

    <List height={600} itemCount={items.length} itemSize={200} width="100%">
      {({ index, style }: { index: number; style: React.CSSProperties }) => {
        const item = items[index]

        if (!item) return null

        return (
          <div style={style}>
            <div className="card">
              <p className="card-title">{item.title}</p>

              <a href={`/instances/${item.id}`}>Ver detalhe</a>

              <p>Solicitante: {item.requester}</p>

              <div className="card-actions">
                <button onClick={() => handleApprove(item)}>Aprovar</button>
                <button>Reprovar</button>
              </div>
            </div>
          </div>
        )
      }}
    </List>
  </div>
)
}