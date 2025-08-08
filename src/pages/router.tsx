import AuthLayout from "@/layouts/auth-layout";
import { createBrowserRouter, Link } from "react-router-dom";
import LoginPage from "./login-page";
import RegisterPage from "./register-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Link to="/auth/login">
          <button>Login</button>
        </Link>
        <br />
        <Link to="/auth/register">
          <button>Register</button>
        </Link>
      </div>
    ),
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        index: true,
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
]);
