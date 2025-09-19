import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import "./header.css";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  
  return ( 
    /* /*?----------------------------Header---------------------------- */      
    <header>
      <div className="container">
        <div className="logo">
          <h1>
            Sixteen <span>Clothing</span>
          </h1>              
        </div>             

        <nav className={open ? "nav active" : "nav"}>
          <ul>
            <li className="active">
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/OurProducts">
                Our Products
              </a>
            </li>
            <li>
              <a href="/AboutUs">About Us</a>
            </li>
            <li>
              <a href="/ContactUs">Contact Us</a>
            </li>
          </ul>
        </nav>

        <GiHamburgerMenu
          className="menu-toggle"
          onClick={() => setOpen(!open)}
        />
      </div>
    </header>
  );
}
