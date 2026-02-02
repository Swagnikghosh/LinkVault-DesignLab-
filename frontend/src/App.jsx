import { Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import ItemPage from "./pages/ItemPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UploadPage />} />
      <Route path="/item/:id" element={<ItemPage />} />
      <Route path="/file/:id" element={<ItemPage />} />
    </Routes>
  );
}
