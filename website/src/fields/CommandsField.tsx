import { useState } from 'react'
import type { CommandEntry, FieldRendererProps } from '../types'

export function CommandsField({ value: entries, onChange }: FieldRendererProps) {
  const [expanded, setExpanded] = useState<number | null>(null)
  const [newName, setNewName] = useState('')
  const [newCommand, setNewCommand] = useState('')

  const update = (idx: number, field: 'name' | 'command', value: string) => {
    const next = entries.map((e: CommandEntry, i: number) => i === idx ? { ...e, [field]: value } : e)
    onChange(next)
  }

  const remove = (idx: number) => {
    onChange(entries.filter((_: CommandEntry, i: number) => i !== idx))
  }

  const add = () => {
    if (newName.trim() && newCommand.trim()) {
      onChange([...entries, { name: newName.trim(), command: newCommand.trim() }])
      setNewName('')
      setNewCommand('')
    }
  }

  return (
    <div className="commands-editor">
      {entries.map((entry: CommandEntry, idx: number) => (
        <div className={`cmd-row ${expanded === idx ? 'expanded' : ''}`} key={idx}>
          {expanded === idx ? (
            <div className="cmd-edit">
              <input
                type="text"
                className="field-input cmd-name-input"
                value={entry.name}
                onChange={e => update(idx, 'name', e.target.value)}
                placeholder="命令说明"
              />
              <input
                type="text"
                className="field-input cmd-command-input"
                value={entry.command}
                onChange={e => update(idx, 'command', e.target.value)}
                placeholder="命令"
              />
              <div className="cmd-actions">
                <button className="cmd-done-btn" onClick={() => setExpanded(null)}>完成</button>
                <button className="cmd-delete-btn" onClick={() => { remove(idx); setExpanded(null) }}>删除</button>
              </div>
            </div>
          ) : (
            <div className="cmd-view" onClick={() => setExpanded(idx)}>
              <span className="cmd-name">{entry.name}</span>
              <code className="cmd-command">{entry.command}</code>
            </div>
          )}
        </div>
      ))}
      <div className="cmd-add-row">
        <input
          type="text"
          className="field-input cmd-name-input"
          value={newName}
          onChange={e => setNewName(e.target.value)}
          placeholder="命令说明"
          onKeyDown={e => { if (e.key === 'Enter' && newName && newCommand) { e.preventDefault(); add() } }}
        />
        <input
          type="text"
          className="field-input cmd-command-input"
          value={newCommand}
          onChange={e => setNewCommand(e.target.value)}
          placeholder="命令"
          onKeyDown={e => { if (e.key === 'Enter' && newName && newCommand) { e.preventDefault(); add() } }}
        />
        <button className="add-btn" onClick={add}>+</button>
      </div>
    </div>
  )
}