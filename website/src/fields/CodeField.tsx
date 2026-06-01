import type { FieldRendererProps } from '../types'
import { useFieldContext } from './FieldContext'

export function CodeField({ value }: FieldRendererProps) {
  const { fileContent } = useFieldContext()
  const lines = fileContent?.[value]
  return (
    <pre className="code-block">
      <code>
        {lines?.join('\n') || `无法读取 ${value}`}
      </code>
    </pre>
  )
}