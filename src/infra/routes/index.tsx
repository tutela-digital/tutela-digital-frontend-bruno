import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../../features/Home";
import Listagem from "../../features/Home/components/Listagem";
import Login from "../../features/Login";
import Layout from "../../shared/layout/Layout";
import { Paths } from "../paths";
import { ProtectedRoute } from "./ProtectedRoute";

function Routes() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: Paths.LOGIN,
      element: <Login />,
    },
    {
      path: Paths.PREFFIX,
      element: (
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          path: Paths.HOME,
          element: (
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          ),
        },
        {
          path: Paths.TMP,
          element: (
            <ProtectedRoute>
              <Listagem />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default Routes;
