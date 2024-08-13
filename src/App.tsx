import GlobalContext from "./contexts/GlobalContext";
import Routes from "./infra/routes";

function App() {
  return (
    <GlobalContext>
      <Routes />
    </GlobalContext>
  )
}

export default App
