import { Link, NavLink } from "react-router-dom"
import logoBlue from '../assets/images/logo_blue.png';

const Header = () => {
  return (
    <header className="header">
        <h1>
            <Link to="/" className="logo">
				<img src={logoBlue} alt="" />
				<span className="sr-only">아우어테이스트</span>
			</Link>
        </h1>
        <nav className="gnb_pc">
            <ul>
                <li>
                    <NavLink to="/brandstory">BRAND STORY</NavLink>
                    <NavLink to="/portfolio">PORTFOLIO</NavLink>
                    <NavLink to="/studio">STUDIO</NavLink>
                    <NavLink to="/contact">CONTACT</NavLink>
                </li>
            </ul>
        </nav>

        <nav className="gnb_mo" style={{ display: "none" }}>
            <ul>
                <li>
                    <NavLink to="/brandstory">BRAND STORY</NavLink>
                    <NavLink to="/portfolio">PORTFOLIO</NavLink>
                    <NavLink to="/studio">STUDIO</NavLink>
                    <NavLink to="/contact">CONTACT</NavLink>
                </li>
            </ul>
        </nav>

        
    </header>
  )
}

export default Header