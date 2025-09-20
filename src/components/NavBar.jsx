import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <li class="nav-item">
              <NavLink to={"/"} className="nav-link active">
                Home
              </NavLink>
            </li>
            <li class="nav-item">
              <NavLink to={"/contact"} className="nav-link active">
                Contact
              </NavLink>
            </li>
            <li class="nav-item">
              <NavLink to={"/about"} className="nav-link active">
                About
              </NavLink>
            </li>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default NavBar;
