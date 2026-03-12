import { Routes, Route } from "react-router"
import DefaultLayout from "./layouts/DefaultLayout"
import HomePage from "./pages/HomePage"

const App: React.FC = () => {
  return (
    <DefaultLayout brand="Rick and Morty">
      <Routes>
        <Route index path="/" element={<HomePage />} />
      </Routes>
    </DefaultLayout>
  )
}

export default App
