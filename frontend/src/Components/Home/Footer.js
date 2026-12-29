import React from "react";
import { Col, Container, Navbar, Row } from "react-bootstrap";
// import logo from "../../Images/7861942-removebg-preview.png"
import { BsBriefcaseFill } from "react-icons/bs";
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import WorkIcon from '@mui/icons-material/Work';
import SsidChartIcon from '@mui/icons-material/SsidChart';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import { useLocation, useNavigate } from "react-router-dom";

import HomeWorkIcon from '@mui/icons-material/HomeWork';
import EventIcon from '@mui/icons-material/Event';
import SchoolIcon from '@mui/icons-material/School';
import GroupsIcon from '@mui/icons-material/Groups';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import EmailIcon from '@mui/icons-material/Email';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import { Link } from 'react-router-dom';

const Footer = ({ brandData }) => {
    const navigate = useNavigate();

    return (

        <>
            <Container fluid className="border footer-container pt-3">

                <Row>
                    <Col lg={12} xl={3}>
                        <Navbar.Brand onClick={() => navigate("/")} style={{ fontSize: "20px" }} className="text-light ms-4 ps-2">
                            <img src={brandData?.logo} className="img-fluid main-logo" />
                            {/* {brandData?.brandName} */}
                        </Navbar.Brand>
                    </Col>
                    <Col sm={6} lg={3} xl={2} className="text-sm-start mt-sm-0 mt-3">
                        <ul className="footer-list">
                            <li className="footer-title">About Us</li>

                            <li>
                                <Link to="/about">
                                    <HomeWorkIcon fontSize="small" className="me-2" />
                                    Our School
                                </Link>
                            </li>

                            <li>
                                <Link to="/gallery">
                                    <EventIcon fontSize="small" className="me-2" />
                                    Events
                                </Link>
                            </li>

                            <li>
                                <Link to="/about">
                                    <SchoolIcon fontSize="small" className="me-2" />
                                    Services
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    <Col sm={6} lg={3} xl={2} className="text-sm-start">
                        <ul className="footer-list">
                            <li className="footer-title">Academics</li>

                            <li>
                                <Link to="/academic">
                                    <GroupsIcon fontSize="small" className="me-2" />
                                    Faculty
                                </Link>
                            </li>

                            <li>
                                <Link to="/academic">
                                    <SportsSoccerIcon fontSize="small" className="me-2" />
                                    Sports
                                </Link>
                            </li>

                            <li>
                                <Link to="/gallery">
                                    <PhotoLibraryIcon fontSize="small" className="me-2" />
                                    Gallery
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    <Col sm={6} lg={3} xl={2} className="text-sm-start">
                        <ul className="footer-list">
                            <li className="footer-title">Contact Us</li>

                            <li>
                                <a href="mailto:navjyoti@email.com">
                                    <EmailIcon fontSize="small" className="me-2" />
                                    navjyoti@email.com
                                </a>
                            </li>

                            <li>
                                <a href="tel:76573632537">
                                    <LocalPhoneIcon fontSize="small" className="me-2" />
                                    76573632537
                                </a>
                            </li>

                            <li>
                                <Link to="/contact">
                                    <ContactPhoneIcon fontSize="small" className="me-2" />
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </Col>
                    <Col sm={6} lg={3} xl={3} className="text-sm-start">
                        <ul className="footer-list">
                            <li className="footer-title">social platforms</li>
                            <div className="social-icon-parent">
                                <div className="social-icon-child social-icon-child-2">
                                    <button className="social-icon-button btn-2">
                                        <InstagramIcon sx={{ color: "#833ab4" }} />

                                    </button>
                                </div>
                                <div className="social-icon-child social-icon-child-3">
                                    <button className="social-icon-button btn-3">
                                        <WhatsAppIcon sx={{ color: "#25D366" }} />
                                    </button>
                                </div>
                                <div className="social-icon-child social-icon-child-4">
                                    <button className="social-icon-button btn-4">
                                        <FacebookIcon sx={{ color: "#1877F2" }} />
                                    </button>
                                </div>
                            </div>

                        </ul>
                    </Col>
                </Row>
            </Container>


        </>
    )
}

export default Footer;