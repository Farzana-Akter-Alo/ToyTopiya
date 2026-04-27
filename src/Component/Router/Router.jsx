import React from "react";
import { createBrowserRouter } from "react-router";
import HomeLayOut from "../Layout/HomeLayOut";
import Home from "../Home/Home";
import ToyCardDetails from "../Pages/ToyCardDetails/ToyCardDetails";
import NewsDetails from "../Pages/Update/NewsDetails";
import Category from "../Pages/Category/Category";
import About from "../Pages/About/About";
import Terms from "../Pages/Terms/Terms";
import Contact from "../Pages/Contact/Contact";
import MyProfile from "../Pages/MyProfile/MyProfile";
import Faq from "../Pages/Faq/Faq";
import PuzzleToy from "../Pages/Category/PuzzleToy";
import EducationalToy from "../Pages/Category/EducationalToy";
import RemotToy from "../Pages/Category/RemotToy";
import SoftToy from "../Pages/Category/SoftToy";
import OutdoorToy from "../Pages/Category/OutdoorToy";
import CraftToy from "../Pages/Category/CraftToy";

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
        path: "terms-condition",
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
        path: "/my-profile",
        element: <MyProfile></MyProfile>,
      },
      {
        path: "/category",
        element: <Category></Category>,
        children: [
          {
            path: "educational",
            element: <EducationalToy></EducationalToy>,
          },
          {
            path: "puzzle",
            element: <PuzzleToy></PuzzleToy>,
          },
          {
            path: "remote",
            element: <RemotToy></RemotToy>,
          },
          {
            path: "soft",
            element: <SoftToy></SoftToy>,
          },
          {
            path: "outdoor",
            element: <OutdoorToy></OutdoorToy>,
          },
          {
            path: "craft",
            element: <CraftToy></CraftToy>,
          },
        ],
      },
      {
        path: "/toy/:id",
        element: <ToyCardDetails></ToyCardDetails>,
      },
      {
        path: "/news/:id",
        element: <NewsDetails></NewsDetails>,
      },
    ],
  },
]);
