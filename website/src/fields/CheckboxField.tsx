import type { FieldRendererProps } from '../types'

export function CheckboxField({ value, onChange }: FieldRendererProps) {
  return (
    <label className="checkbox-label">
      <input
        type="checkbox"
        checked={value}
        onChange={e => onChange(e.target.checked)}
      />
      <span>已安装</span>
    </label>
  )
}