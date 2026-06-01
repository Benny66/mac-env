import type { FieldRendererProps } from '../types'
import { useFieldContext } from './FieldContext'

export function LiveTextField({ value: pointer, field }: FieldRendererProps) {
  const { liveData } = useFieldContext()
  const entry = liveData?.[pointer]
  const fallback = field.fallback ?? ''

  if (!liveData) {
    return <span className="live-text loading">查询中...</span>
  }

  if (entry && !entry.error) {
    const text = entry.value ?? ''
    return (
      <div className="live-text live">
        <span className="live-value">{text}</span>
        <span className="live-badge live-badge--ok">实时</span>
      </div>
    )
  }

  return (
    <div className="live-text offline">
      <span className="live-value fallback">{fallback}</span>
      <span className="live-badge live-badge--offline">离线</span>
    </div>
  )
}
