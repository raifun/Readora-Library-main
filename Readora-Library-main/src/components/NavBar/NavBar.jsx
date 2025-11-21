import './nav-bar.css'
import logo from '../../assets/logo.png';
// import owl from '../../assets/owl.png';
import { NavLink } from 'react-router';

function NavBar(){
    return(<>
       <nav className="sidebar">
            <div className='nav-logo'>
                <img src={logo} alt="Readora Logo"/>
                <p>Readora</p>
                
            </div>
            <div className='nav-link'>
                <NavLink to="/homepage" ><i class="fa-solid fa-house-chimney-window"></i>Home</NavLink>
                <NavLink to="/bookList" ><i class="fa-solid fa-book"></i>Book List</NavLink>
                <NavLink to="/profile"><i class="fa-solid fa-user"></i>Profile</NavLink>
                <NavLink to="/aboutUs"><i class="fa-solid fa-feather"></i>About Us</NavLink>
            </div>
       
        </nav> 

    
    </>)
}
export default NavBar;