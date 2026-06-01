import type { ModuleConfig } from '../types'
import { getIcon } from '../icons'

interface SidebarProps {
  modules: ModuleConfig[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function Sidebar({ modules, selectedId, onSelect }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h1 className="sidebar-title">Mac Env</h1>
      <nav>
        {modules.map(m => (
          <button
            key={m.id}
            className={`module-btn ${m.id === selectedId ? 'active' : ''}`}
            onClick={() => onSelect(m.id)}
          >
            <span className="icon">{getIcon(m.icon)}</span>
            {m.name}
          </button>
        ))}
      </nav>
    </aside>
  )
}