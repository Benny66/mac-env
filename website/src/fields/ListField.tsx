import { useState } from 'react'
import type { FieldRendererProps } from '../types'

export function ListField({ value: items, onChange }: FieldRendererProps) {
  const [input, setInput] = useState('')

  const add = () => {
    if (input.trim()) {
      onChange([...items, input.trim()])
      setInput('')
    }
  }

  const remove = (idx: number) => {
    onChange(items.filter((_: string, i: number) => i !== idx))
  }

  return (
    <div className="list-editor">
      <div className="list-items">
        {items.map((item: string, i: number) => (
          <span key={i} className="list-tag">
            {item}
            <button className="tag-remove" onClick={() => remove(i)}>x</button>
          </span>
        ))}
      </div>
      <div className="list-add">
        <input
          type="text"
          className="field-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add() } }}
          placeholder="输入后按回车添加"
        />
        <button className="add-btn" onClick={add}>+</button>
      </div>
    </div>
  )
}