import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import NewForm from "./pages/NewForm";
import SavedForms from "./pages/SavedForms";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/new" element={<NewForm />} />
        <Route path="/saved" element={<SavedForms />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;