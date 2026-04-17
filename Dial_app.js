import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Password from "./Password";
import Register from"./Register";
import Teacherlayout from './Teacherlayout';
import Teacherdashboard from "./Teacherdashboard";
import Managestudent from "./Managestudent";
import Managedemo from "./Managedemo";
import Managepayment from "./Managepayment";
import Manageattendance from "./Manageattendance";
import Teacherprofile from "./Teacherprofile";

export default function Dial_app() {
  return (
    <div>
      <BrowserRouter basename="/teachers">
        <Routes>

          <Route index element={<Login />} />
          <Route path="/password" element={<Password />} />
         <Route path="/register" element={<Register />} />
         <Route path='/' element={<Teacherlayout/>} >
         <Route path="/teacherdashboard" element={<Teacherdashboard/>}/>
         <Route path="/managestudent" element={<Managestudent/>}/>
         <Route path="/managedemo" element={<Managedemo/>}/>
          <Route path="/managepayment" element={<Managepayment/>}/>
          <Route path="/manageattendance" element={<Manageattendance/>}/>
          <Route path="/teacherprofile" element={<Teacherprofile/>}/>

         </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}