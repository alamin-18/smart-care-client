import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../Home/Home";
import DoctorDtails from "../DocotorDetails/DoctorDtails";
import Services from './../Home/Services';
import ContactUs from './../ContactUs/ContactUs';
import SingUp from "../SingUp/SingUp";
import LoginPage from "../LoginPage/LoginPage";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    errorElement: <div>404 Not Found</div>,
    children: [
        {
            path:'/',
            element:<Home/>,
        },
        {
          path:'/doctor/:id',
          element:<DoctorDtails/>,
          loader:({params})=>fetch(`http://127.0.0.1:8000/doctor/list/${params.id}`)
        },
        {
          path:'/service/',
          element:<Services/>,
          
        },
        {
          path:'/Contact-us/',
          element:<ContactUs/>,
          
        },
        {
          path:'/SingUp/',
          element:<SingUp/>,
          
        },
        {
          path:'/Login/',
          element:<LoginPage/>,
          
        },
    ]
  },
]);
export default router;