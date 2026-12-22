import Aside from "../components/Aside"
import Info from "../components/Info"
import Representation from "../components/Representation"

function Element() {
    return (
        <main className="flex flex-col items-center justify-center h-screen w-screen">
            <Aside />
            <main className="grid md:grid-cols-2 md:grid-rows-1 grid-rows-2 grid-cols-1 flex-11/12 h-full w-full">
                <Representation />
                <Info />
            </main>
        </main>
    )
}

export default Element