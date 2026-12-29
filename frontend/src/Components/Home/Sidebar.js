import React, { useState } from "react";
import { Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Col, Container, Row } from "react-bootstrap";
import { BiAlarm } from "react-icons/bi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import '@coreui/coreui/dist/css/coreui.min.css';

import {
    CSidebar,
    CSidebarHeader,
    CSidebarNav,
    CNavGroup,
    CNavItem,
} from "@coreui/react";
const Sidebar = ({ logo }) => {

    const getLocation = useLocation();
    const [activeMenu, setActiveMenu] = useState("")
    const location = useLocation();
    const navigate = useNavigate();





    const menuItems = [
        {
            name: "Home",
            icon: "bi-house",
            path: "/"
        },
        {
            name: "Academic",
            icon: "bi-book",
            path: "/academic"
        },
        {
            name: "About",
            icon: "bi-info-circle",
            path: "/about"
        },
        {
            name: "Gallery",
            icon: "bi-images",
            path: "/gallery"
        },
        {
            name: "Contact",
            icon: "bi-telephone",
            path: "/contact"
        }
    ];


    return (
        <>

            <Container fluid className="sidebar-container">


                <Row className="mt-">
                    <Col className="px-0">
                        <Container fluid>
                            <Row >



                                <Col xs={12} className="px-0">


                                    <CSidebar className="border-end vh-100 w-100 position-absolute">

                                        <Row>
                                            <Col>
                                                <img
                                                    style={{ height: "70px" }}
                                                    className="img-fluid p-1"
                                                    src={logo}
                                                    alt="logo"
                                                />
                                            </Col>
                                        </Row>

                                        <CSidebarNav>
                                            {menuItems.map((menu, index) => {

                                                const isActive =
                                                    menu.path === "/"
                                                        ? location.pathname === "/"
                                                        : location.pathname.startsWith(menu.path);

                                                return (
                                                    <CNavItem
                                                        key={index}
                                                        component={Link}
                                                        to={menu.path}
                                                        active={isActive}
                                                        onClick={() => navigate(menu.path)}
                                                        className={
                                                            isActive
                                                                ? "fw-bold text-primary"
                                                                : ""
                                                        }
                                                    >
                                                        <i className={`bi ${menu.icon} me-2`} />
                                                        {menu.name}
                                                    </CNavItem>
                                                );
                                            })}
                                        </CSidebarNav>

                                    </CSidebar>
                                </Col>


                            </Row>



                        </Container>
                    </Col>
                </Row>
            </Container>

        </>
    )
}
export default Sidebar;