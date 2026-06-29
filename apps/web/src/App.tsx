import { useEditorStore } from './store/editorStore'
import { WelcomeScreen } from './components/WelcomeScreen'
import { Topbar } from './components/layout/Topbar'
import { Editor } from './components/editor/Editor'
import { LeftSidebar } from './components/layout/LeftSidebar'
import { Inspector } from './components/layout/Inspector'

function App() {
  const currentView = useEditorStore((state) => state.currentView)

  if (currentView === 'welcome') {
    return <WelcomeScreen />
  }

  return (
    <div className="h-screen w-screen bg-[#e5e5e5] flex flex-col overflow-hidden">
      <div className="print:hidden flex-none">
        <Topbar />
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex-none print:hidden flex flex-col z-10">
          <LeftSidebar />
        </div>

        {/* Center Canvas Workspace */}
        <main className="flex-1 overflow-auto relative print:p-0 print:overflow-visible">
          {/* We wrap Editor in a centering container */}
          <div className="min-w-full min-h-full flex justify-center py-12 px-8">
            <Editor />
          </div>
        </main>

        {/* Right Sidebar (Inspector) */}
        <div className="w-72 bg-white border-l border-gray-200 flex-none print:hidden flex flex-col z-10">
          <Inspector />
        </div>
      </div>
    </div>
  )
}

export default App
