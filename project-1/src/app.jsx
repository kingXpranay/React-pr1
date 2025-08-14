import './App.css';
import HeroSection from './components/Hero';

const App =  () => {


    return <div>
        <nav className="container">
            <div className="logo">
            
            <img src="/images/brand_logo.png" alt="logo" />
            </div>
          <ul className='nav-style'>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Location</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
          <button>Login</button>
            </nav>
            <HeroSection />
    </div>
};

export default App;