import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Layout from "./components/layout/layout";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Homepage />} />
      </Routes>
    </Layout>
  );
}

export default App;
