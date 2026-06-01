import { useState, useEffect, useCallback } from 'react'
import type { FieldRendererProps } from '../types'
import { useFieldContext } from './FieldContext'
import { setGoEnv } from '../api/client'

export function GoEnvField({ value: filterKeys }: FieldRendererProps) {
  const { goVersion, goEnv } = useFieldContext()
  const [editValues, setEditValues] = useState<Record<string, string>>({})
  const [dirty, setDirty] = useState<Set<string>>(new Set())
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle')

  useEffect(() => {
    if (goEnv) {
      setEditValues(goEnv)
      setDirty(new Set())
    }
  }, [goEnv])

  const displayedKeys = filterKeys && Array.isArray(filterKeys) && filterKeys.length > 0
    ? filterKeys.filter((k: string) => k in (goEnv ?? {}))
    : Object.keys(goEnv ?? {})

  const handleChange = useCallback((key: string, value: string) => {
    setEditValues(prev => ({ ...prev, [key]: value }))
    setDirty(prev => new Set(prev).add(key))
    setStatus('idle')
  }, [])

  const handleSave = async () => {
    if (!dirty.size) return
    setSaving(true)
    try {
      const changes: Record<string, string> = {}
      for (const key of dirty) {
        changes[key] = editValues[key]
      }
      const newEnv = await setGoEnv(changes)
      setEditValues(newEnv)
      setDirty(new Set())
      setStatus('saved')
      setTimeout(() => setStatus('idle'), 2000)
    } catch {
      setStatus('error')
    } finally {
      setSaving(false)
    }
  }

  if (!goEnv) {
    return <div className="go-env-loading">加载中...</div>
  }

  return (
    <div className="go-env-field">
      {goVersion && <div className="go-version">{goVersion}</div>}
      <div className="go-env-table">
        {displayedKeys.map(key => {
          const original = goEnv[key] ?? ''
          const current = editValues[key] ?? ''
          const isDirty = dirty.has(key) && current !== original
          return (
            <div className={`go-env-row ${isDirty ? 'dirty' : ''}`} key={key}>
              <span className="go-env-key">{key}</span>
              <input
                type="text"
                className="field-input go-env-value"
                value={current}
                onChange={e => handleChange(key, e.target.value)}
              />
            </div>
          )
        })}
      </div>
      {dirty.size > 0 && (
        <div className="go-env-actions">
          <button className="save-btn" onClick={handleSave} disabled={saving}>
            {saving ? '保存中...' : `保存修改 (${dirty.size})`}
          </button>
          {status === 'saved' && <span className="status saved">已保存</span>}
          {status === 'error' && <span className="status error">保存失败</span>}
        </div>
      )}
    </div>
  )
}