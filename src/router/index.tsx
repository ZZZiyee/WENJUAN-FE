import React from "react"
import { createBrowserRouter } from "react-router-dom"

import MainLayout from "../layouts/MainLayout"
import ManageLayout from "../layouts/ManageLayout"
import QuestionLayout from "../layouts/QuestionLayout"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import NotFound from "../pages/NotFound"
import List from "../pages/manage/List"
import Trash from "../pages/manage/Trash"
import Star from "../pages/manage/Star"
import Edit from "../pages/question/Edit"
import Stat from "../pages/question/Stat"

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },

      {
        path: "manage",
        element: <ManageLayout />,
        children: [
          {
            path: "list",
            element: <List />,
          },
          {
            path: "star",
            element: <Star />,
          },
          {
            path: "trash",
            element: <Trash />,
          },
        ],
      },
      
      {
        path: "*",//404 路由配置，都写在最后（兜底）
        element: <NotFound />,
      },
    ],
  },
  {
    path: "question",
    element: <QuestionLayout />,
    children: [
      {
        path: "edit/:id",
        element: <Edit />,
      },
      {
        path: "stat/:id",
        element: <Stat />,
      },
    ]
  },
])

export default router

//常用常量
export const HOME_PATHNAME = "/"
export const LOGIN_PATHNAME = "/login"
export const REGISTER_PATHNAME = "/register"
export const LIST_PATHNAME = "/manage/list"
export const STAR_PATHNAME = "/manage/star"
export const TRASH_PATHNAME = "/manage/trash"
export const QUESTION_PATHNAME = "/question"
export const QUESTION_EDIT_PATHNAME = "/question/edit/:id"
export const QUESTION_STAT_PATHNAME = "/question/stat/:id"