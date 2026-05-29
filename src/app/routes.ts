import { createBrowserRouter } from "react-router";
import Landing from "./pages/Landing";
import QueryBuilder from "./pages/QueryBuilder";
import Checkout from "./pages/Checkout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/query-builder",
    Component: QueryBuilder,
  },
  {
    path: "/checkout",
    Component: Checkout,
  },
]);
