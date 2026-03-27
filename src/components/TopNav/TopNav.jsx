import { Container, Nav, Navbar } from "react-bootstrap";
import "./TopNav.scss";

export default function TopNav({ onGo }) {
  return (
    <Navbar expand="sm" variant="dark" className="topnav">
      <Container>
        <Navbar.Brand
          className="brand"
          role="button"
          onClick={() => onGo("hero", "navbar_brand")}
        >
          Kenyani
        </Navbar.Brand>

        <Nav className="flex-row gap-3 flex-nowrap">
          <Nav.Link onClick={() => onGo("experience", "navbar_link")}>
            Experience
          </Nav.Link>
          <Nav.Link onClick={() => onGo("projects", "navbar_link")}>
            Work
          </Nav.Link>
          <Nav.Link onClick={() => onGo("contact", "navbar_link")}>
            Contact
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
