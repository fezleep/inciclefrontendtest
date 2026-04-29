import { useState } from 'react'
import { useForm } from 'react-hook-form'

type TemplateKey = 'A' | 'B'

type Field = {
  name: string
  label: string
}

const templates: Record<TemplateKey, Field[]> = {
  A: [
    { name: 'amount', label: 'Valor' },
    { name: 'reason', label: 'Motivo' },
  ],
  B: [
    { name: 'amount', label: 'Valor' },
    { name: 'department', label: 'Departamento' },
  ],
}

export default function NewInstance() {
  const [template, setTemplate] = useState<TemplateKey>('A')

  const { register, handleSubmit, reset, getValues } = useForm()

  function onSubmit(data: any) {
    console.log('SUBMIT:', data)
  }

  function handleTemplateChange(newTemplate: TemplateKey) {
    const currentValues = getValues()

    const allowedFields = templates[newTemplate].map(f => f.name)

    const filteredValues: Record<string, any> = {}

    Object.keys(currentValues).forEach(key => {
      if (allowedFields.includes(key)) {
        filteredValues[key] = currentValues[key]
      }
    })

    setTemplate(newTemplate)
    reset(filteredValues)
  }

  return (
    <div>
      <h2>Nova Instância</h2>

      <select
        value={template}
        onChange={e => handleTemplateChange(e.target.value as TemplateKey)}
      >
        <option value="A">Template A</option>
        <option value="B">Template B</option>
      </select>

      <form onSubmit={handleSubmit(onSubmit)}>
        {templates[template].map(field => (
          <div key={field.name}>
            <label>{field.label}</label>
            <input {...register(field.name)} />
          </div>
        ))}

        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}