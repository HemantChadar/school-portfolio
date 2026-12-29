import React, { useContext, useState } from "react";
import { Col, Container, Nav, Navbar, NavDropdown, Offcanvas, Row } from "react-bootstrap";
import logo from "../Images/logo.png"
import { MDBDropdown, MDBDropdownItem, MDBDropdownMenu, MDBDropdownToggle, MDBNavbarItem } from "mdb-react-ui-kit";
import { Button, IconButton } from "@mui/material";
import { Menu } from "@mui/icons-material";
import { BiMenu } from "react-icons/bi";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import ScrollToTop from "react-scroll-to-top";
import { FaArrowUp } from "react-icons/fa";
import Sidebar from "./Sidebar";




const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

const Header = ({ brandData }) => {
    const navigate = useNavigate();
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);




    const [activeNav, setActiveNav] = useState("current")

    const location = useLocation();
    console.log("location--adsfg", location.pathname)





    return (
        <>

            <Offcanvas style={{ maxWidth: "70%" }} show={show} onHide={handleClose}>
                <Offcanvas.Body className="p-0" >
                    <Sidebar logo={brandData.logo} />
                </Offcanvas.Body>
            </Offcanvas>

            <Container fluid style={{ boxShadow: "0 1px 6px 0px gray" }} className="ps-0 pe-0 fixed-top top-header" >
                <Navbar style={{ height: "71px" }} collapseOnSelect expand="lg" className="pt-0 pb-0">
                    <Container fluid className="ps-0 pe-0">

                        <Navbar.Brand onClick={() => navigate("/")} >
                            <img src={brandData?.logo} className="img-fluid main-logo ms-1" />

                        </Navbar.Brand>


                        <Navbar.Toggle onClick={handleShow} aria-controls="responsive-navbar-nav" className="toggle-icon" >
                            <BiMenu size={30} />
                        </Navbar.Toggle>

                        <Navbar.Collapse id="responsive-navbar-nav">
                            <Nav className="ms-auto me-auto d-sm-flex d-none">
                                <ul className="snip1211">
                                    <li className={location.pathname === "/" ? "current" : ""}><a onClick={() => navigate("/")} >Home</a></li>
                                    <li className={location.pathname === "/about" ? "current" : ""}><a onClick={() => navigate("/about")} >About Us</a></li>
                                    <li className={location.pathname === "/academic" ? "current" : ""} ><a onClick={() => navigate("/academic")}>Academics</a></li>
                                    <li className={location.pathname === "/gallery" ? "current" : ""}><a onClick={() => navigate("/gallery")}>Gallery</a></li>
                                    <li className={location.pathname === "/contact" ? "current" : ""}><a onClick={() => navigate("/contact")}>Contact</a></li>
                                </ul>
                            </Nav>
                            {/* <Nav className="ms-auto d-lg-flex d-none me-2">
                                <Button size="small" variant="contained" className="theam-btn">Login</Button>
                            </Nav> */}

                        </Navbar.Collapse>

                    </Container>
                </Navbar>
            </Container>

            <ScrollToTop className="sticky-scroll-to-top" style={{ marginRight: "-30px" }} smooth
                component={<FaArrowUp color={"#ffffff"} size={20} />} />

            <Outlet />
            <Footer brandData={brandData} />    

        </>
    )
}
export default Header;