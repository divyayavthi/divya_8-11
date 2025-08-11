  
    import { Routes, Route } from 'react-router-dom';
    import Home from './Home';
    import About from './About';
    import Contact from './Contact';

    function Approutes() {
      return (
        <Routes>
          <Route path="/Home" element={<Home/>} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact/>} />
        </Routes>
      );
    }
    export default Approutes;