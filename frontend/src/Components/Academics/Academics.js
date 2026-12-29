import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Teachers from "./Teachers";
import Sports from "./Sports";


const Academic = ({ brandData }) => {


    return (
        <>

            <Container className="mt-5 pt-4">
                <Row className="mt-5">
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                    <Col sm={4} lg={2} className="text-center h2">Academics</Col>
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                </Row>
                <Row xs={{ cols: 1 }} className="mt-4" >
                    <Col md={6} className="sub-title"><span className="h4 ">{brandData?.academictitle}</span></Col>

                    <Col className="mt-4">
                        <p>
                            {brandData?.academicDiscription}
                        </p>
                    </Col>
                    <Col><span className="h4 sub-title mt-5">TEACHERS AND FACULTY</span></Col>

                    <Col className="mt-4 mb-4">
                        <Teachers />
                    </Col>

                    <Col><span className="h4 sub-title mt-5">SPORTS AND GAMES</span></Col>
                    <Col className="mt-3 mb-5">
                        <Sports />
                    </Col>


                </Row>


            </Container>


        </>
    )
}
export default Academic;