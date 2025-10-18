import logo from './logo.svg';
import { Routes, Route, Link} from 'react-router-dom';
import Home from './pages/home'
import About from './pages/about'
import User from './pages/user';
import './App.css';

function App() {
  return (
   <>
   <nav>
    <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/user">User</Link>
   </nav>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/user" element={<User />} />
   </Routes>
   </>
  );
}

export default App;
