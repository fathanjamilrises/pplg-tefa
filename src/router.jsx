import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Beranda from "./pages/Beranda";
import NotFound from "./pages/Notfound";
import Profil from "./pages/Profil";
import Instruktur from "./pages/Instruktur";
import Organisasi from "./pages/Organisasi";
import Himpunan from "./pages/Himpunan";
import Codebar from "./pages/Codebar";
import Codeplay from "./pages/Codeplay";
import Karya from "./pages/Karya";
import PrestasiSiswa from "./pages/PrestasiSiswa";
import Outfit from "./pages/Outfit";
import Milestone from "./pages/Milestone";
import Alumni from "./pages/Alumni";
import Profesi from "./pages/Profesi";


const router = createBrowserRouter([
  {path: "/", element: <Beranda />},
  {path: "/profil", element: <Profil/>},
  {path: "/instruktur", element: <Instruktur/>},
  {path: "/organisasi", element: <Organisasi/>},
  {path: "/organisasi/himpunan", element: <Himpunan/>},
  {path: "/organisasi/codebar", element: <Codebar/>},
  {path: "/organisasi/codeplay", element: <Codeplay/>},
  {path: "/karya", element: <Karya/>},
  {path: "/prestasi-siswa", element: <PrestasiSiswa/>},
  {path: "/outfit", element: <Outfit/>},
  {path: "/milestone", element: <Milestone/>},
  {path: "/alumni", element: <Alumni/>},
  {path: "/profesi", element: <Profesi/>},
  { path: "*", element: <NotFound/> }

]);

export default router;
