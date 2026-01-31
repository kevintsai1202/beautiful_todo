import { Experience } from './components/canvas/Experience'
import { TodoInput } from './components/ui/TodoInput'

function App() {
  return (
    <main className="w-full h-screen relative bg-[#121212] overflow-hidden">
      <Experience />

      {/* HTML Overlay */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-between p-8">
        <header className="flex justify-center pt-8">
          <h1 className="text-white font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 text-3xl opacity-80 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10 bg-white/5">
            3D To-Do
          </h1>
        </header>

        <TodoInput />
      </div>
    </main>
  )
}

export default App
