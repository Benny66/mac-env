import type { FieldRendererProps } from '../types'
import { useFieldContext } from './FieldContext'

export function LiveListField({ value: pointer, field }: FieldRendererProps) {
  const { liveData } = useFieldContext()
  const entry = liveData?.[pointer]
  const fallback: string[] = field.fallback ?? []

  if (!liveData) {
    return <span className="live-list loading">查询中...</span>
  }

  if (entry && !entry.error) {
    const items: string[] = Array.isArray(entry.value) ? entry.value : []
    return (
      <div className="live-list live">
        <div className="list-items">
          {items.map((item: string, i: number) => (
            <span key={i} className="list-tag live-tag">{item}</span>
          ))}
        </div>
        <span className="live-badge live-badge--ok">实时</span>
      </div>
    )
  }

  return (
    <div className="live-list offline">
      <div className="list-items">
        {fallback.map((item: string, i: number) => (
          <span key={i} className="list-tag fallback-tag">{item}</span>
        ))}
      </div>
      <span className="live-badge live-badge--offline">离线</span>
    </div>
  )
}
