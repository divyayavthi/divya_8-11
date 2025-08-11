import NavbarComponent from './Component/NavbarComponent';
import React, { Suspense, lazy } from 'react';
import { Outlet, BrowserRouter as Router } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import HeroSection from './Component/Herosection';
import Layout from './Layout';
//  lazy load
const Home = lazy(() => import('./Home'));
const About = lazy(() => import('./About'));
const Contact = lazy(() => import('./Contact'));
const Service = lazy(() => import('./Service'));
function App() {
  return (
<Router>
      
          
      <Suspense fallback={<div>Loading...</div>}> 
        <Routes>
          <Route path="/" element={<Layout />}>
           <Route path="/Home" element={<Home />} />
           <Route path="/About" element={<About />} />
           <Route path="/Contact" element={<Contact/>} />
           <Route path="/Service" element={<Service/>} />
           
          </Route>

         
        </Routes>
       
      </Suspense>

</Router> 

   
  );
}

export default App;

