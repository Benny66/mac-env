import type { FieldConfig } from '../types'
import { getFieldRenderer } from './registry'

interface FieldRendererWrapperProps {
  fieldKey: string
  field: FieldConfig
  onChange: (value: any) => void
}

export function FieldRenderer({ field, onChange }: FieldRendererWrapperProps) {
  const Component = getFieldRenderer(field.type)

  if (!Component) {
    return (
      <div className="field-group">
        <label className="field-label">{field.label}</label>
        <div style={{ color: 'var(--danger-default)' }}>
          Unknown field type: {field.type}
        </div>
      </div>
    )
  }

  return (
    <div className="field-group">
      <label className="field-label">{field.label}</label>
      <Component value={field.value} onChange={onChange} field={field} />
    </div>
  )
}