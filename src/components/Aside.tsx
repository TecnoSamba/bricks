import useAppState from "../lib/state"
import { ChevronLeft } from 'pixelarticons/react'

function Aside() {
    const { el, setEl } = useAppState()

    const handleReturn = () => {
        setEl(null)
    }

    return (
        <aside className="flex-1/12 w-full h-full flex items-center px-4 gap-4">
            <button className="cursor-pointer active:scale-80 transition-transform" onClick={handleReturn}><ChevronLeft /></button>
            <h3 className="text-2xl font-bold">{el?.name}</h3>
        </aside>
    )
}

export default Aside