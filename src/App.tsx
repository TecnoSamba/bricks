import Greeting from "./pages/Greeting"
import useAppState from "./lib/state"
import Element from "./pages/Element"

function App() {
  const { el } = useAppState()

  return (
    <>
      {
        !el
        ? <Greeting />
        : <Element />
      }
    </>
  )
}

export default App
