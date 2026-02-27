import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { getCategories } from '../../ProductosxAPI';
import CartWidget from '../CartWidget/CartWidget';
import './NavBar.css';

const NavBar = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
      getCategories().then(data => {
      setCategories(data); 
    });
  }, []);

  return (
    <nav className="NavbarContainer">
      <Link to="/" className="NavbarLogo"> 
        <h3>myPetShop</h3>
      </Link>
      
      <div className="NavbarLinks">
        <NavLink to="/" className={({isActive}) => isActive ? 'ActiveOption' : 'Option'}>Inicio</NavLink>
        
        <details className="DropdownMenu">
            <summary className="DropdownTitle">Categorías</summary>
            <div className="DropdownContent">
                {categories.map((cat) => (
                    <NavLink 
                        key={cat.slug} 
                        to={`/category/${cat.slug}`}
                        className="DropdownItem"
                        onClick={(e) => e.target.closest('details').removeAttribute('open')}
                    >
                        {cat.name}
                    </NavLink>
                ))}
            </div>
        </details>
      </div>

      <CartWidget />
      
    </nav>
  );
};

export default NavBar;