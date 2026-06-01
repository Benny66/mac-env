import type { FieldRendererProps } from '../types'

export function TextField({ value, onChange }: FieldRendererProps) {
  return (
    <input
      type="text"
      className="field-input"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  )
}