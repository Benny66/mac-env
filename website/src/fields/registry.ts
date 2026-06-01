import type { FieldRendererComponent, FieldType } from '../types'

const registry = new Map<string, FieldRendererComponent>()

export function registerField(type: FieldType, component: FieldRendererComponent): void {
  registry.set(type, component)
}

export function getFieldRenderer(type: FieldType): FieldRendererComponent | undefined {
  return registry.get(type)
}