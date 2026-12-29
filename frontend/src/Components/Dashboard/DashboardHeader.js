import React, { useEffect, useState } from "react";
import { Col, Container, Nav, Navbar, NavDropdown, Offcanvas, Row } from "react-bootstrap";
import logo from "../Images/image1.jpg"
import { MDBDropdown, MDBDropdownItem, MDBDropdownMenu, MDBDropdownToggle, MDBNavbarItem } from "mdb-react-ui-kit";
import { Button, IconButton } from "@mui/material";
 import { BiMenu } from "react-icons/bi";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import ScrollToTop from "react-scroll-to-top";
import { FaArrowUp } from "react-icons/fa";
import DashboardSidebar from "./DashboardSidebar";
import "../Dashboard/Assets/DashboardStyle.css"




const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

const DashboardHeader = ({brandData}) => {
    const navigate = useNavigate();


    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);



    const [activeNav, setActiveNav] = useState("current")

    const location = useLocation();

    const checkAdminLogin = () => {
        const adminData = JSON.parse(
            sessionStorage.getItem("adminData")
        );
        if (!adminData) {
            navigate("/");
            return false;
        }
        return true;
    };


    useEffect(() => {
         checkAdminLogin();
    }, []);


const logoutAdmin = () => {

    sessionStorage.removeItem("adminData");

    navigate("/");
};


    return (
        <>
            <Offcanvas style={{ maxWidth: "70%" }} show={show} onHide={handleClose}>
                <Offcanvas.Body className="p-0" >
                    <DashboardSidebar brandData={brandData} />
                </Offcanvas.Body>
            </Offcanvas>

            <Container fluid >
                <Row>
                    <Col xs={0} sm={3} className="px-0 d-sm-block d-none position-relative">
                        <DashboardSidebar brandData={brandData} />
                    </Col>
                    <Col xs={12} sm={9} className="px-0">
                        <Navbar collapseOnSelect expand="sm" className="pt-0 pb-0 dashboard-header">
                            <Container fluid className="ps-0 pe-0">

                                <Nav className=" d-lg-none d-flex">
                                    <Button onClick={logoutAdmin} variant="contained" className="theam-btn" size="small">Log out</Button>
                                </Nav>
                                <Navbar.Toggle onClick={handleShow} aria-controls="responsive-navbar-nav" className="toggle-icon" >
                                    <BiMenu size={30} />
                                </Navbar.Toggle>

                                <Navbar.Collapse id="responsive-navbar-nav">

                                    <Nav className="ms-auto d-lg-flex d-none me-2">
                                        <Button onClick={logoutAdmin} size="small" variant="contained" className="theam-btn">Log out</Button>
                                    </Nav>

                                </Navbar.Collapse>

                            </Container>
                        </Navbar>

                        <div className="dashboard-outer">
                            <Outlet />
                        </div>
                    </Col>

                </Row>

            </Container>

            <ScrollToTop className="sticky-scroll-to-top" style={{ marginRight: "-30px" }} smooth
                component={<FaArrowUp color={"#ffffff"} size={20} />} />



        </>
    )
}
export default DashboardHeader;