import { MDBCarousel, MDBCarouselCaption, MDBCarouselItem } from "mdb-react-ui-kit";
import React, { useEffect, useState } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";

import { CCarousel, CCarouselItem, CImage } from "@coreui/react";
import Notification from "./Notification";
import { Avatar, Button } from "@mui/material";
import { FaLongArrowAltRight } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { Reveal } from "react-awesome-reveal";
import GalleryCard from "../Gallery/GalleryCard";
import image1 from "../Images/school-img.jpg"
import Services from "./Services";
import Events from "./Events";
import Toppers from "./Toppers";
import { getBannerList } from "../redux/action";
import { useDispatch, useSelector } from "react-redux";


const HomePage = ({ brandData }) => {

    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { bannerListArray } = useSelector((state) => state.mainReducer);
    const [title, setTitle] = useState();
    useEffect(() => {
        if (bannerListArray?.data?.length) {
            setProducts(bannerListArray.data);
        } else {
            dispatch(getBannerList());
        }
    }, [dispatch, bannerListArray]);



    const slideImg1 = "";
    const slideImg2 = "";
    const slideImg3 = "";

    const [images, setImages] = useState([
        {
            id: 1,
            img: image1
        },
        {
            id: 2,
            img: image1
        },
        {
            id: 3,
            img: image1
        }
    ])
    return (
        <>
            <Container fluid className="mt-5 pt-4">
                <Row>
                    <Col className="ps-0 pe-0">
                        <CCarousel controls indicators autoFocus>


                            {
                                Array.isArray(products) && products.map((data) => {
                                    return (
                                        <CCarouselItem key={data.id}>
                                            <CImage className="d-block w-100 slider-img" src={data.image} alt="slide 1" />
                                        </CCarouselItem>
                                    )
                                })
                            }



                        </CCarousel>

                    </Col>
                </Row>
                <Row className=" ">
                    <Col className="bg-primary pt-3 pb-3 h5 d-flex justify-content-center align-items-center text-light" sm={2}>
                        Latest News
                    </Col>
                    <Col sm={10} className="">
                        <Notification />
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Container>
                            <Row className="mt-3">
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                                <Col sm={4} lg={2} className="text-center h2">Our School</Col>
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                            </Row>

                            <Row className="mt-3">
                                <Col sm={12} md={6} className="mt-3">
                                    <div style={{ fontSize: "30px" }}>
                                        {brandData?.aboutUs}
                                    </div>
                                    <div>
                                        {brandData?.ourSchoolDescription}
                                    </div>
                                </Col>
                                <Col sm={12} md={6} className="mt-3">
                                    <Link
                                        className="text-decoration-none"
                                    >
                                        <Reveal from="left"
                                            keyframes={[
                                                { opacity: 0, transform: "perspective(800px) rotateY(-80deg)" },
                                                { opacity: 1, transform: "perspective(800px) rotateY(0deg)" },
                                            ]}
                                            duration={700}>
                                            <Card style={{ cursor: "pointer", transition: "transform 0.3s" }}
                                                onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                                                onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
                                                <img src={brandData?.ourSchoolImage} />
                                            </Card>
                                        </Reveal>
                                    </Link>
                                </Col>
                            </Row>
                            <Row className="mt-5">
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                                <Col sm={4} lg={2} className="text-center h2">Toppers</Col>
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                            </Row>

                            <Row className="mt-5">
                                <Col>
                                    <Toppers />

                                </Col>
                            </Row>
                            <Row className="mt-5">
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                                <Col sm={4} lg={2} className="text-center h2">Events</Col>
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                            </Row>

                            <Row className="mt-3">
                                <Col>
                                    <Events />
                                </Col>
                            </Row>
                            <Row className="mt-5">
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                                <Col sm={4} lg={2} className="text-center h2">Services</Col>
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                            </Row>
                            <Row className="mt-4">
                                <Col>
                                    <Services />
                                </Col>
                            </Row>
                            <Row className="mt-5">
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                                <Col sm={4} lg={2} className="text-center h2">Gallery</Col>
                                <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                            </Row>
                            <Row className="mt-4">

                                <GalleryCard />

                            </Row>

                            <Row className="mt-4 mb-5">
                                <Col className="text-center">
                                    <Button onClick={() => navigate("/gallery")} variant="contained" size="small" className="theam-btn">View More</Button>
                                </Col>
                            </Row>
                        </Container>
                    </Col>
                </Row>

            </Container>

        </>
    )
}
export default HomePage