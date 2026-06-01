import type { ModuleConfig } from '../types'
import { FieldRenderer, FieldProvider } from '../fields'
import type { LiveDataEntry } from '../fields/FieldContext'

interface FieldsPanelProps {
  module: ModuleConfig
  saveStatus: 'idle' | 'saving' | 'saved' | 'error'
  fileContent: Record<string, string[]> | null
  goVersion: string | null
  goEnv: Record<string, string> | null
  liveData: Record<string, LiveDataEntry> | null
  onSave: () => void
  onUpdateField: (key: string, value: any) => void
}

export function FieldsPanel({ module, saveStatus, fileContent, goVersion, goEnv, liveData, onSave, onUpdateField }: FieldsPanelProps) {
  return (
    <main className="editor">
      <header className="editor-header">
        <h2>{module.name}</h2>
        <div className="save-area">
          {saveStatus === 'idle' && (
            <button className="save-btn" onClick={onSave}>保存</button>
          )}
          {saveStatus === 'saving' && (
            <span className="status saving">保存中...</span>
          )}
          {saveStatus === 'saved' && (
            <span className="status saved">已保存</span>
          )}
          {saveStatus === 'error' && (
            <>
              <span className="status error">保存失败</span>
              <button className="save-btn" onClick={onSave}>重试</button>
            </>
          )}
        </div>
      </header>
      <FieldProvider value={{ fileContent, goVersion, goEnv, liveData }}>
        <div className="fields">
          {Object.entries(module.fields).map(([key, field]) => (
            <FieldRenderer
              key={key}
              fieldKey={key}
              field={field}
              onChange={v => onUpdateField(key, v)}
            />
          ))}
        </div>
      </FieldProvider>
    </main>
  )
}