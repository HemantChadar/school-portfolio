import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import image1 from "../Images/image1.jpg";

import { Reveal } from "react-awesome-reveal";
const About = ({ brandData }) => {


    return (
        <>

            <Container className="mt-5 pt-4 mb-3">
                <Row className="mt-5">
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                    <Col sm={4} lg={2} className="text-center h2">About Us</Col>
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                </Row>

                <Row className="mt-3">
                    <Col>
                        <p>
                            {
                                brandData?.aboutUsDescription
                            }
                        </p>
                    </Col>
                </Row>

                <Row className="mt-4"><Col><span className="h4 sub-title">Our Mission</span></Col></Row>
                <Row className="mt-4">
                    <Col xs={12} md={6} className="mt-2"
                        style={{ cursor: "pointer", transition: "transform 0.3s" }}
                        onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                        onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                    >
                        <Reveal keyframes={[
                            { opacity: 0, transform: "translateY(-40px)" },
                            { opacity: 1, transform: "translateY(8px)" },
                            { opacity: 1, transform: "translateY(0)" },
                        ]}
                            duration={700}>
                            <img

                                className="img-fluid rounded hover-shadow"
                                src={brandData?.ourMitionImage} />
                        </Reveal>
                    </Col>
                    <Col xs={12} md={6} className="mt-2">
                        <p>
                            {brandData?.ourMitionDescription}
                        </p>
                    </Col>
                </Row>

                <Row className="mt-5"><Col><span className="h4 sub-title">Director</span></Col></Row>


                <Row className="mt-5">
                    <Col xs={12} md={6} className="mt-3">

                        <div >
                            <div className="h5 mb-0">{brandData?.director}</div>
                            <div className="">{brandData?.directorQualification}</div>

                            <p className="mt-2">
                                {brandData?.directorDescription}
                            </p>
                        </div>




                    </Col>
                    <Col className="mt-3 mb-4" xs={12} md={6}
                        style={{ cursor: "pointer", transition: "transform 0.3s" }}
                        onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                        onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
                        <Reveal keyframes={[
                            { opacity: 0, transform: "translateY(-40px)" },
                            { opacity: 1, transform: "translateY(8px)" },
                            { opacity: 1, transform: "translateY(0)" },
                        ]}
                            duration={700}>
                            <img

                                className="img-fluid rounded hover-shadow"
                                src={brandData?.directorImage} />
                        </Reveal>

                    </Col>
                </Row>
            </Container>

        </>
    )
}
export default About;