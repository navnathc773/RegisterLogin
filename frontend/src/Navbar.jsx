import {createBrowserRouter, RouterProvider} from "react-router-dom";
import { App } from "./App";
import { Home } from "./Home";
import { Login } from "./Login";
export const Navbar=()=>{
    const router=createBrowserRouter([
        {
            path:"/",
            element:<Home />,

            children:[
                {
                    path:"/register",
                    element:<App />
                },
                {
                    path:"/login",
                    element:<Login />
                }
            ]
        }
    ])

    return <RouterProvider router={router}/>
}