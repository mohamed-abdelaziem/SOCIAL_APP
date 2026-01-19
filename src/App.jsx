import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Components/MainLayout/MainLayout.jsx";
import Home from "./Components/Home/Home.jsx";
import Profile from "./Components/Profile/Profile.jsx";
import Login from "./Components/Login/Login.jsx";
import Register from "./Components/Register/Register.jsx";
import NotFound from "./Components/NotFound/NotFound.jsx";
import UserAuthContextProvider from "./context/UserAuthContext.jsx";
import PostsContextProvider from "./context/PostsContext.jsx";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import PostDetails from './Components/PostDetails/PostDetails';
import { Toaster } from "react-hot-toast";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css"



const query = new QueryClient();

const _router = createBrowserRouter([
  // main layout router
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
      },

      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },

        {
        path: "post-details/:id",
        element: (
          <ProtectedRoute>
            <PostDetails/>
          </ProtectedRoute>
        ),
      },

      { path: "login", element: <Login /> },

      { path: "register", element: <Register /> },

      { path: "*", element: <NotFound /> },
      
    ],
  },
]);

function App() {
  return (
    <>
      <UserAuthContextProvider>
          <PostsContextProvider>
            <QueryClientProvider client={query}>
              <RouterProvider router={_router} />
              <Toaster/>
            </QueryClientProvider>
          </PostsContextProvider>
      </UserAuthContextProvider>
    </>
  );
}

export default App;
