import type { FieldRendererProps } from '../types'

export function TextareaField({ value, onChange }: FieldRendererProps) {
  return (
    <textarea
      className="field-textarea"
      value={value}
      onChange={e => onChange(e.target.value)}
      rows={4}
    />
  )
}