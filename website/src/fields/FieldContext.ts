import { createContext, useContext } from 'react'

export interface LiveDataEntry {
  value: any
  error: boolean
}

export interface FieldContextValue {
  fileContent: Record<string, string[]> | null
  goVersion: string | null
  goEnv: Record<string, string> | null
  liveData: Record<string, LiveDataEntry> | null
}

const FieldContext = createContext<FieldContextValue>({
  fileContent: null,
  goVersion: null,
  goEnv: null,
  liveData: null,
})

export const FieldProvider = FieldContext.Provider

export function useFieldContext(): FieldContextValue {
  return useContext(FieldContext)
}
