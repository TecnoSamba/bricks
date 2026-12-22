import { RADIUS } from "../lib/CONSTANTS"
import useAppState from "../lib/state"

function Representation() {
    const { el, activeLev, setActiveLev } = useAppState()

    return (
        <div className="col-1 md:row-1 row-1 h-full w-full flex py-20 justify-center">
            <div className="grid place-items-center">
                {
                    el?.eDistribution.map((e, i) => {
                        const diameter = RADIUS + 70 * i
                        const rotateDuration = 32 + i * 4

                        return <div 
                            key={i} 
                            className={`col-start-1 row-start-1 border rounded-full relative flex items-center justify-center animate-spin`} 
                            style={{ 
                                width: `${diameter}px`, 
                                height: `${diameter}px`,
                                zIndex: 98 - i,

                                animationDuration: i !== activeLev - 1 ? `${rotateDuration}s` : '0s',
                                animationDirection: i % 2 === 0 ? 'normal' : 'reverse',

                                borderColor: activeLev === (i + 1) ? 'oklch(42.4% 0.199 265.638)' : 'oklch(97% 0 none)'
                            }}
                            onMouseOver={() => setActiveLev(i + 1)} 
                            onMouseLeave={() => setActiveLev(0)}
                        >
                            {
                                Array.from({ length: e }, (_, electron) => {
                                    const angle = (360 / e) * electron

                                    return <div 
                                        key={e} 
                                        style={{
                                            transform: `rotate(${angle}deg) translateY(-${diameter / 2}px)`
                                        }}
                                        className="absolute w-4 h-4 bg-neutral-100 rounded-full pointer-events-none" 
                                    />
                                })
                            }
                        </div>
                    })
                }

                <div className="col-start-1 row-start-1 flex items-center justify-center h-16.5 gap-2 z-99 *:cursor-default">
                    <div className="flex-1 h-full flex flex-col items-center justify-between">
                        <span>{el?.A}</span>
                        <span>{el?.Z}</span>
                    </div>

                    <h1 className="text-7xl font-semibold">{el?.symbol}</h1>
                </div>
            </div>
        </div>
    )
}

export default Representation