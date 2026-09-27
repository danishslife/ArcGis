import { CollegesUniversitiesProvider } from "../useContext/collegesUniversitiesContext";
import Navbar from "../components/Navbar";
import ArcgisMap from "../components/ArcgisMap";
import { Outlet } from "react-router-dom";

function MapLayout() {
  return (
    <CollegesUniversitiesProvider>
      <Navbar>
        <ArcgisMap />
        <Outlet />
      </Navbar>
    </CollegesUniversitiesProvider>
  );
}

export default MapLayout;
