import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Admin from "./pages/Admin/Admin";
import ASalas from "./pages/Admin/ASalas/ASalas";
import Layout from "./components/Layout/Layout";
import Header from "./components/Header/Standard/Header";
import AHeader from "./components/Header/Admin/AHeader";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<> <Homepage/> <Header/> </>}/>
        <Route path="/Admin" element={<> <Admin/> <AHeader/> </>}/>
        <Route path="/Admin/Salas" element={<> <ASalas/> <AHeader/> </>}/>
      </Routes>
    </Layout>
  );
}

export default App;
