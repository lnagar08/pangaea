import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { useAuth } from "../provider/authProvider";
import { ProtectedRoute } from "../ProtectedRoute";
import Home from '../../Home.jsx';
import Admin from "../Admin.jsx";
import Colors from "../pages/Colors.jsx";
import AddColor from "../pages/AddColor.jsx";
import EditColor from "../pages/EditColor.jsx";
import Patterns from "../pages/Patterns.jsx";
import AddPattern from "../pages/AddPattern.jsx";
import EditPattern from "../pages/EditPattern.jsx";
import Enquires from "../pages/Enquiries.jsx";
import ViewEnquires from "../pages/ViewEnquiries.jsx";
import ChangePassword from "../pages/ChangePassword.jsx";
const Routes = () => {
  const { token } = useAuth();
//console.log(token);
  // Define public routes accessible to all users
  const routesForPublic = [
    {
      path: "/",
      element: <Home />
    },
    {
      path: "/admin",
      element: <Admin />
    }
  ];

  // Define routes accessible only to authenticated users
  const routesForAuthenticatedOnly = [
    {
      path: "/",
      element: <ProtectedRoute />, // Wrap the component in ProtectedRoute
      children: [
        {
          path: "/admin/manage_colors",
          element: <Colors />,
        },
        {
            path: "/admin/manage_colors/add",
            element: <AddColor />
        },
        {
            path: "/admin/manage_colors/edit/:colorId",
            element: <EditColor />
        },
        {
          path: "/admin/manage_pattern",
          element: <Patterns />,
        },
        {
          path: "/admin/manage_patterns/add",
          element: <AddPattern />
        },
        {
          path: "/admin/manage_patterns/edit/:patternid",
          element: <EditPattern />
        },
        {
          path: "/admin/manage_enquiry",
          element: <Enquires />,
        },
        {
          path: "/admin/manage_enquiry/:enquirieid",
          element: <ViewEnquires />,
        },
        {
          path: "/admin/change_password",
          element: <ChangePassword />,
        },
        {
            path: "/admin/logout",
            element: <div>Logout</div>
        }
      ],
    },
  ];

  // Define routes accessible only to non-authenticated users
  const routesForNotAuthenticatedOnly = [
    {
      path: "/admin",
      element: <Admin />,
    }
  ];

  // Combine and conditionally include routes based on authentication status
  const router = createBrowserRouter([
    ...routesForPublic,
    ...(!token ? routesForNotAuthenticatedOnly : []),
    ...routesForAuthenticatedOnly,
  ]);

  // Provide the router configuration using RouterProvider
  return <RouterProvider router={router} />;
};

export default Routes;