import { create } from "zustand"
import type { PeriodicElement } from "./types"

interface AppState {
    el: PeriodicElement | null,
    setEl: (el: PeriodicElement | null) => void,

    activeLev: number,
    setActiveLev: (activeLev: number) => void
}

const useAppState = create<AppState>()((set) => ({
    el: null,
    setEl: (el) => set(() => ({ el })),

    activeLev: 0,
    setActiveLev: (activeLev) => set(() => ({ activeLev }))
}))

export default useAppState