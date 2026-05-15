import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CreateOrganization from './pages/org/orgCreation.tsx';
import ViewOrganisation from './pages/org/orgView.tsx';
import Login  from './pages/auth/login.tsx';
import SignUp from './pages/auth/signup.tsx';
import Dashboard from './pages/org/index.tsx';
import PermissionFlags from './pages/org/featureFlags.tsx';
import UserComponent from './pages/org/user.tsx';
import { Provider } from 'react-redux';
import store from './store.ts';

const router = createBrowserRouter([
    {
        path: "/",
        element: <App /> 
    },
    {
        path: "/login",
        element: <Login />
    },
    {
      path: "/sign-up",
      element: <SignUp/>
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
      children: [
        {
            path: "create-org",
            element: <CreateOrganization />
        },

        {
            path: "view-org",
            element: <ViewOrganisation />
        },

        {
          path: "f-flags",
          element: <PermissionFlags/>
        },

        {
          path:'users',
          element: <UserComponent/>
        }
      ]
    }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>,
)
