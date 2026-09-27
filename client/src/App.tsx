import esriConfig from "@arcgis/core/config";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./useContext/authContext";
import { SavedUniversitiesProvider } from "./useContext/savedUniversitiesContext";
import MapLayout from "./routes/MapLayout";
import SavedUniversitiesLayout from "./routes/RequireAuth";

esriConfig.apiKey = import.meta.env.VITE_ARCGIS_API_KEY;

function App() {
  return (
    <AuthProvider>
      <SavedUniversitiesProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MapLayout />}>
              <Route path="/" element={null} />
              <Route path="/saved" element={<SavedUniversitiesLayout />} />
              <Route path="*" element={null} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SavedUniversitiesProvider>
    </AuthProvider>
  );
}

export default App;
