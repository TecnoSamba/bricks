import { useState } from "react"
import Logo from "../components/Logo"
import useAppState from "../lib/state"
import ELEMENTS from "../lib/elements"
import { SquareChevronDown } from "pixelarticons/react"

function Greeting() {
    const { setEl } = useAppState()

    const [inputEl, setInputEl] = useState<string>('')
    const [inputState, setInputState] = useState<'wrong' | 'ok' | 'initial'>('initial')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.currentTarget.value
        setInputEl(val)

        if (!val.trim()) {
            setInputState('initial')
            return
        }

        const el = ELEMENTS.find(el => el.symbol.toLowerCase() === val.toLowerCase())
        if (el) setInputState('ok')
            else setInputState('wrong')
        
    }

    const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const val = e.currentTarget.value
        const el = ELEMENTS.find(el => el.symbol.toLowerCase() === val.toLowerCase())
        
        if (el) {
            setEl(el)
        }
    }

    return (
        <>
            <main className="w-screen h-screen flex flex-col items-center justify-center gap-4">
                <Logo />
                <input type="text" autoFocus placeholder="Type an element to start" className={`text-center p-2 text-lg focus-visible:outline-0 border rounded-lg ${inputState === 'initial' ? 'border-transparent bg-transparent' : inputState === 'ok' ? 'border-green-800 bg-green-800' : 'border-red-800 bg-red-800'} capitalize placeholder:normal-case`} value={inputEl} onChange={handleChange} onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(e) }} maxLength={2} />
                <span className="flex items-center gap-2 text-neutral-300 transition-opacity" style={{ opacity: inputState === 'ok' ? '100%' : '0%' }}><SquareChevronDown /> Enter</span>
            </main>
            <span className="fixed bottom-4 right-6">Made with ❤️ by <a href="https://github.com/tecnosamba" target="__blank" className="underline">@Tecnosamba</a></span>
        </>
    )
}

export default Greeting