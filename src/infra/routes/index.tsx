import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../../features/Login";
import { Paths } from "../paths";
import { ProtectedRoute } from "./ProtectedRoute";
import Layout from "../../shared/layout/Layout";
import Home from "../../features/Home";
import Cadastro from "../../features/Cadastro";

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
      path: Paths.CADASTRO,
      element: <Cadastro />,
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
        }
      ]
    }
  ]);

  return <RouterProvider router={routes} />;
}

export default Routes;