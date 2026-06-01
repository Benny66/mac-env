import { useModules } from './hooks/useModules'
import { useFileContent } from './hooks/useFileContent'
import { Sidebar } from './components/Sidebar'
import { FieldsPanel } from './components/FieldsPanel'
import './fields'
import './App.css'

function App() {
  const { modules, selectedId, editData, saveStatus, setSelectedId, handleSave, updateField } = useModules()
  const { fileContent, goVersion, goEnv, liveData } = useFileContent()

  return (
    <div className="app">
      <Sidebar modules={modules} selectedId={selectedId} onSelect={setSelectedId} />
      {editData ? (
        <FieldsPanel
          module={editData}
          saveStatus={saveStatus}
          fileContent={fileContent}
          goVersion={goVersion}
          goEnv={goEnv}
          liveData={liveData}
          onSave={handleSave}
          onUpdateField={updateField}
        />
      ) : (
        <main className="editor">
          <div className="empty-state">选择一个模块开始编辑</div>
        </main>
      )}
    </div>
  )
}

export default App