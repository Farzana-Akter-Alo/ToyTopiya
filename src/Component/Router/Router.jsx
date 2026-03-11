import React from "react";
import { createBrowserRouter } from "react-router";
import HomeLayOut from "../Layout/HomeLayOut";
import Home from "../Home/Home";
import About from "../Pages/About";
import Faq from "../Pages/Faq";
import Contact from "../Pages/Contact";
import Category from "../Pages/Category";
import Terms from "../Pages/Terms";
import MyProfile from "../Pages/MyProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayOut></HomeLayOut>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "about",
        element: <About></About>,
      },
      {
        path: "terms & condition",
        element: <Terms></Terms>,
      },
      {
        path: "faq",
        element: <Faq></Faq>,
      },
      {
        path: "contact",
        element: <Contact></Contact>,
      },
      {
        path: "/my profile",
        element: <MyProfile></MyProfile>,
      },
      {
        path: "/category",
        element: <Category></Category>,
      },
    ],
  },
]);
