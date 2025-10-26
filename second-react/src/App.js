import Form from './form/form'
import { Products } from './products/products';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Link } from "react-router-dom";
import Home from './home/home'
import Skills from'./skills/skills'
import Projects from './projects/projects'
import './App.css';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


function App() {
  return (
    <div className="App">

      <Router>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">My portofolio</Link>
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/skills">skills</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/projects">projects</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          
              <Route path="/" element={<Home/>}/>
                 <Route path="/skills" element={<Skills/>}/>
                 <Route path="/projects" element={<Projects/>}/>
   
       </Routes>
       </Router>
    </div>
  );
}

export default App;
