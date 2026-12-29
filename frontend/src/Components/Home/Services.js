import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import img1 from "../Images/image1.jpg"
import img2 from "../Images/image1.jpg"
import img3 from "../Images/image1.jpg"
import { Reveal } from "react-awesome-reveal";
import bus from "../Images/image1.jpg"
import smartClass from "../Images/image1.jpg"
import test from "../Images/image1.jpg"
import { useDispatch, useSelector } from "react-redux";
import { getServiceList } from "../redux/action";
import noImg from "../Images/no-img.png"
import { Button } from "@mui/material";


const Services = () => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { serviceListArray } = useSelector((state) => state.mainReducer);
    const [fulldescription, setFulldescription] = useState();
    const [title, setTitle] = useState();
    useEffect(() => {
        if (serviceListArray?.data?.length) {
            setProducts(serviceListArray.data);
        } else {
            dispatch(getServiceList());
        }
    }, [dispatch, serviceListArray]);


    const openDescriptionModal = (data) => {
        setFulldescription(data.description);
        setTitle(data.title);
        setShow(true);
    }




    return (
        <>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{title}</Modal.Title>
                </Modal.Header>
                <Modal.Body>{fulldescription}</Modal.Body>
                <Modal.Footer>
                    <Button variant="contained" color="success" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
            <Container>
                <Row>

                    {
                        products && Array.isArray(products) && products.map((data, index) => {
                            return (
                                <Col key={index} md={6} xl={4} className=" mt-3 ">
                                    <div
                                        style={{ cursor: "pointer", transition: "transform 0.3s", Height: "280px" }}
                                        onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                                        onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                                        className="services_card hover-shadow pb-3">
                                        <Reveal keyframes={[
                                            { opacity: 0, transform: "translateY(-40px)" },
                                            { opacity: 1, transform: "translateY(8px)" },
                                            { opacity: 1, transform: "translateY(0)" },
                                        ]}
                                            duration={700}
                                             >
                                            <img src={data.image || noImg} alt={data.title} />
                                            <h3>{data.title}</h3>
                                            <Container className="pb-5">
                                                <Row xs={{ cols: 1 }} >
                                                    <Col>
                                                        {data.description?.length > 200 ? (
                                                            <>
                                                                {data.description.slice(0, 200)}...
                                                                <span onClick={() => openDescriptionModal(data)} className="read-more"> Read More</span>
                                                            </>
                                                        ) : (
                                                            data.description
                                                        )}
                                                    </Col>
                                                </Row>
                                            </Container>
                                        </Reveal>
                                    </div>
                                </Col>
                            )
                        })
                    }



                </Row>
            </Container>




        </>
    )
}
export default Services;