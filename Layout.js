
import { Outlet } from 'react-router-dom';
import NavbarComponent from './Component/NavbarComponent';
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import HeroSection from './Component/Herosection';
function Layout() {
  return (
    <div>
       <NavbarComponent /> 
       <Outlet /> 
       <HeroSection/>
      
    </div>
  );
}

export default Layout;