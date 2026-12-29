
import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom"; 

const DashboardSidebar = ({ brandData }) => {

    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        {
            name: "Brand Info",
            icon: "bi-building",
            children: [
                { name: "Create Brand Info", path: "/admin/create-brand-info" },
                { name: "Brand Info Report", path: "/admin/brand-info-report" },
            ],
        },
        {
            name: "Toppers",
            icon: "bi-trophy",
            children: [
                { name: "Create Toppers", path: "/admin/create-toppers" },
                { name: "Toppers Report", path: "/admin/toppers-report" },
            ],
        },
        {
            name: "News",
            icon: "bi-newspaper",
            children: [
                { name: "Create News", path: "/admin/create-news" },
                { name: "News Report", path: "/admin/news-report" },
            ],
        },
        {
            name: "Event",
            icon: "bi-calendar-event",
            children: [
                { name: "Create Event", path: "/admin/create-event" },
                { name: "Events Report", path: "/admin/event-report" },
            ],
        },
        {
            name: "Service",
            icon: "bi-gear",
            children: [
                { name: "Create Service", path: "/admin/create-service" },
                { name: "Services Report", path: "/admin/service-report" },
            ],
        },
        {
            name: "Banner",
            icon: "bi-image",
            children: [
                { name: "Create Banner", path: "/admin/create-banner" },
                { name: "Banner Report", path: "/admin/banner-report" },
            ],
        },
        {
            name: "Gallery",
            icon: "bi-images",
            children: [
                { name: "Create Gallery", path: "/admin/create-gallery" },
                { name: "Gallery Report", path: "/admin/gallery-report" },
            ],
        },
        {
            name: "Faculty",
            icon: "bi-person-workspace",
            children: [
                { name: "Create Faculty", path: "/admin/create-faculty" },
                { name: "Faculty Report", path: "/admin/faculty-report" },
            ],
        },
        {
            name: "Sports",
            icon: "bi-dribbble",
            children: [
                { name: "Create Sports", path: "/admin/create-sports" },
                { name: "Sports Report", path: "/admin/sports-report" },
            ],
        },
        {
            name: "Contact Info",
            icon: "bi-telephone",
            children: [
                { name: "Create Contact Info", path: "/admin/create-contact-info" },
                { name: "Contact Info Report", path: "/admin/contact-info-report" },
            ],
        },
    ];

    const [activeMenu, setActiveMenu] = useState("");

    // Automatically open the menu according to current URL
    useEffect(() => {

        const currentMenu = menuItems.find(menu =>
            menu.children.some(child => child.path === location.pathname)
        );

        if (currentMenu) {
            setActiveMenu(currentMenu.name);
        }

    }, [location.pathname]);

    // Toggle dropdown
    const handleMenuToggle = (menuName) => {

        setActiveMenu(prev =>
            prev === menuName ? "" : menuName
        );

    };

    // Navigate to page
    const handleNavigate = (path) => {

        navigate(path);

    };

    return (
        <Container fluid className="custom-sidebar-container p-0">

            <Row className="m-0">

                <Col xs={12} className="p-0">

                    <div className="custom-sidebar">

                        {/* Logo */}
                        <div className="custom-sidebar-logo">
                            <img
                                src={brandData?.logo}
                                alt="School Logo"
                            />
                        </div>

                        {/* Menu */}
                        <div className="custom-sidebar-menu">

                            {menuItems.map((menu, index) => {

                                const isOpen = activeMenu === menu.name;

                                const isActive = menu.children.some(
                                    child => child.path === location.pathname
                                );

                                return (

                                    <div
                                        className="custom-menu-group"
                                        key={index}
                                    >

                                        {/* Main Menu */}
                                        <button
                                            type="button"
                                            className={`custom-menu-toggle ${
                                                isActive ? "active" : ""
                                            }`}
                                            onClick={() =>
                                                handleMenuToggle(menu.name)
                                            }
                                        >

                                            <span className="custom-menu-title">

                                                <i className={`bi ${menu.icon}`}></i>

                                                <span>{menu.name}</span>

                                            </span>

                                            <i className={`bi ${
                                                isOpen
                                                    ? "bi-chevron-up"
                                                    : "bi-chevron-down"
                                            } custom-menu-arrow`}></i>

                                        </button>

                                        {/* Submenu */}
                                        <div
                                            className={`custom-submenu ${
                                                isOpen ? "submenu-open" : ""
                                            }`}
                                        >

                                            {menu.children.map((sub, subIndex) => {

                                                const isSubActive =
                                                    location.pathname === sub.path;

                                                return (

                                                    <button
                                                        type="button"
                                                        key={subIndex}
                                                        className={`custom-submenu-item ${
                                                            isSubActive
                                                                ? "submenu-active"
                                                                : ""
                                                        }`}
                                                        onClick={() =>
                                                            handleNavigate(sub.path)
                                                        }
                                                    >

                                                        <i className="bi bi-dot"></i>

                                                        <span>{sub.name}</span>

                                                    </button>

                                                );

                                            })}

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    </div>

                </Col>

            </Row>

        </Container>
    );
};

export default DashboardSidebar;
