import { Tooltip } from "react-tooltip"
import useAppState from "../lib/state"

function Info() {
    const { el, activeLev, setActiveLev } = useAppState()

    return (
        <>
            <div className="md:col-2 md:row-1 row-2 col-1 w-full h-full p-8 pl-12 flex">
                <main className="w-[70%] h-full border border-neutral-500/10 flex flex-col p-4 items-center gap-8">
                    <h1 className="text-4xl underline">{el?.name}</h1>

                    <section className="flex flex-col w-full text-lg gap-6 items-center">
                        <div className="flex items-center justify-center gap-16 w-full text-xl px-8">
                            <span className="bg-neutral-100 text-neutral-900 flex items-center justify-center p-2 px-4 gap-2 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Atomic Mass'><span className="font-bold">A</span> {el?.A}</span>
                            <span className="bg-neutral-100 text-neutral-900 flex items-center justify-center p-2 px-4 gap-2 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Atomic Number'><span className="font-bold">Z</span> {el?.Z}</span>
                        </div>

                        <div className="flex items-center justify-center gap-16 w-full text-xl px-8">
                            <span className="bg-neutral-100 text-neutral-900 flex items-center justify-center p-2 px-4 gap-4 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Oxidation Numbers'>
                                {el?.oxidation_num.map((num, i) => (
                                    <span key={i} style={{ color: num > 0 ? 'green' : 'red' }}>{num > 0 && '+'}{num}</span>
                                ))}
                            </span>
                        </div>
                    </section>
                    
                    <div className="w-[80%] h-px bg-neutral-500/10" />

                    <section className="flex w-full text-lg py-4 gap-6 items-center justify-between px-4">
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2">
                            <span className="font-bold">Family</span>
                            <span>{el?.family}</span>
                        </div>
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2">
                            <span className="font-bold">Period</span>
                            <span>{el?.period}</span>
                        </div>
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2">
                            <span className="font-bold">Type</span>
                            <span>{el?.type}</span>
                        </div>
                    </section>

                    <div className="w-[80%] h-px bg-neutral-500/10" />

                    <section className="flex w-full text-lg py-4 gap-6 items-center justify-center">
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2">
                            <span className="font-bold">e<sup>-</sup></span>
                            <div className="flex gap-4 items-center justify-center">{
                                el?.elecConf.split('|').map((lev, i) => (
                                    <span key={i} className="cursor-pointer" style={{ color: activeLev === (i + 1) ? 'oklch(42.4% 0.199 265.638)' : '' }} onMouseOver={() => setActiveLev(i + 1)} onMouseLeave={() => setActiveLev(0)}>{lev}</span>
                                ))    
                            }</div>
                        </div>
                    </section>

                    <div className="w-[80%] h-px bg-neutral-500/10" />

                    <section className="flex w-full text-lg py-4 items-center justify-between px-4">
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Relative Atomic Mass'>
                            <span className="font-bold">A<sub>r</sub></span>
                            <span>{el?.atomicMass || '?'}</span>
                        </div>
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Atomic Radius (Van der Waals)'>
                            <span className="font-bold">r<sub>vdW</sub></span>
                            <span>{el?.atomicRadius || '?'}</span>
                        </div>
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Electronegativity'>
                            <span className="font-bold">X<sub>p</sub></span>
                            <span>{el?.electronegativity || '?'}</span>
                        </div>
                        <div className="flex items-center justify-center border border-neutral-500/10 text-xl p-4 gap-4 cursor-default transition-transform hover:-translate-y-2" data-tooltip-id="help" data-tooltip-content='Ionization Energy'>
                            <span className="font-bold">I<sub>1</sub></span>
                            <span>{el?.ionizationEnergy || '?'}</span>
                        </div>
                    </section>
                </main>
            </div>

            <Tooltip id="help" />
        </>
    )
}

export default Info