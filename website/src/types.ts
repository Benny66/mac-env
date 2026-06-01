import type { ComponentType } from 'react'

export type BuiltinFieldType = 'text' | 'textarea' | 'checkbox' | 'list' | 'code' | 'commands' | 'go-env' | 'live-text' | 'live-list'
export type FieldType = BuiltinFieldType | (string & {})

export interface FieldConfig {
  label: string
  type: FieldType
  value: any
  fallback?: any
}

export interface CommandEntry {
  name: string
  command: string
}

export interface ModuleConfig {
  id: string
  name: string
  icon: string
  fields: Record<string, FieldConfig>
}

export interface FieldRendererProps {
  value: any
  onChange: (value: any) => void
  field: FieldConfig
}

export type FieldRendererComponent = ComponentType<FieldRendererProps>