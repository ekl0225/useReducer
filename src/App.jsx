
import TodoApp from './TodoApp'
import bgImage from "./assets/beigebackground.jpg"

function App() {
  

  return (
   <div
  style={{
    minHeight: "100vh",
    minWidth: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>
  <TodoApp />
</div>

  )
}

export default App
