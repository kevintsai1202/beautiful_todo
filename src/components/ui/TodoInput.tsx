import { useState } from 'react'
import { useTodoStore } from '../../store/useTodoStore'
import { ArrowUp } from 'lucide-react'

export const TodoInput = () => {
    const [text, setText] = useState('')
    const addTodo = useTodoStore((state) => state.addTodo)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (text.trim()) {
            addTodo(text)
            setText('')
        }
    }

    return (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-lg px-6 pointer-events-auto">
            <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Add a new task..."
                    className="w-full bg-[#1e1e1e]/80 backdrop-blur-2xl border border-white/10 rounded-full py-4 pl-8 pr-16 text-white text-lg placeholder:text-white/30 focus:outline-none focus:border-white/20 focus:bg-[#252525]/90 transition-all shadow-2xl"
                />
                <button
                    type="submit"
                    disabled={!text.trim()}
                    className="absolute right-2 p-3 bg-white text-black rounded-full transition-transform hover:scale-105 active:scale-95 disabled:opacity-0 disabled:scale-0 shadow-lg"
                >
                    <ArrowUp size={20} strokeWidth={3} />
                </button>
            </form>
        </div>
    )
}
