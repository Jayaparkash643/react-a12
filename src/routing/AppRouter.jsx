import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomepageLayout from './Layouts/HomepageLayout'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Kids from './Pages/Kids'
import Sale from './Pages/Sale'
import Landing from './Landing'
import MensLayout from './Layouts/MensLayout'
import ViewMore from './Pages/ViewMore'
import WomensLayout from './Layouts/WomensLayout'
const AppRouter = () => {
    const router = createBrowserRouter([
      {
        path: "/",
        element: <HomepageLayout></HomepageLayout>,
        children: [
          {
            path: "Men",
            element: <MensLayout></MensLayout>,
            children:[
              {
                index:true,
                element:<Men></Men>
              },
              {
                path:':id',
                element:<ViewMore></ViewMore>
              }
            ]
          },
          {
            path: "Women",
            element:<WomensLayout></WomensLayout>,
            children:[
              {
                index:true,
                element:<Women></Women>
              },
              {
                path:':id',
                element:<ViewMore></ViewMore>
              }
            ]
          },
          {
            path: "Kids",
            element:<Kids></Kids>
          },
          {
            path:"Sale",
            element:<Sale></Sale>
          },
          {
            index:true,
            element:<Landing></Landing>
          }
        ],
      },
    ]);
  return (
    <RouterProvider router = {router}></RouterProvider>
  )
}

export default AppRouter