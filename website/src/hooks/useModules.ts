import { useState, useEffect, useCallback } from 'react'
import type { ModuleConfig } from '../types'
import { getModules, saveModule } from '../api/client'

export function useModules() {
  const [modules, setModules] = useState<ModuleConfig[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [editData, setEditData] = useState<ModuleConfig | null>(null)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  useEffect(() => {
    getModules().then(data => {
      setModules(data)
      if (data.length > 0) {
        setSelectedId(data[0].id)
        setEditData(JSON.parse(JSON.stringify(data[0])))
      }
    })
  }, [])

  useEffect(() => {
    if (selectedId && modules.length > 0) {
      const mod = modules.find(m => m.id === selectedId)
      if (mod) {
        setEditData(JSON.parse(JSON.stringify(mod)))
        setSaveStatus('idle')
      }
    }
  }, [selectedId, modules])

  const handleSave = useCallback(async () => {
    if (!editData) return
    setSaveStatus('saving')
    try {
      await saveModule(editData.id, editData)
      setModules(prev => prev.map(m => m.id === editData.id ? JSON.parse(JSON.stringify(editData)) : m))
      setSaveStatus('saved')
      setTimeout(() => setSaveStatus('idle'), 2000)
    } catch {
      setSaveStatus('error')
    }
  }, [editData])

  const updateField = useCallback((key: string, value: any) => {
    if (!editData) return
    setEditData({
      ...editData,
      fields: {
        ...editData.fields,
        [key]: { ...editData.fields[key], value },
      },
    })
  }, [editData])

  return {
    modules, selectedId, editData, saveStatus,
    setSelectedId, handleSave, updateField,
  }
}