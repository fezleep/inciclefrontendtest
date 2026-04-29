import { useParams } from 'react-router-dom'

export default function InstanceDetail() {
  const { id } = useParams()

  const mock = {
    id,
    template: 'Pedido de Compra',
    requester: 'João',
    status: 'pending',
    events: [
      { id: 1, type: 'created', user: 'João' },
      { id: 2, type: 'approved', user: 'Maria' },
      { id: 3, type: 'pending', user: 'Carlos' },
    ],
  }

  return (
    <div>
      <h2>Instância {id}</h2>

      <p>Template: {mock.template}</p>
      <p>Solicitante: {mock.requester}</p>
      <p>Status: {mock.status}</p>

      <h3>Timeline</h3>

      {mock.events.map(event => (
        <div key={event.id} style={{ border: '1px solid #ccc', margin: 8, padding: 8 }}>
          <p>{event.type}</p>
          <p>{event.user}</p>
        </div>
      ))}
    </div>
  )
}