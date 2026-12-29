import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap";
import image1 from "../Images/image1.jpg"
import { Reveal } from "react-awesome-reveal";
import { getSportsList } from "../redux/action";
import { useDispatch, useSelector } from "react-redux";
import noImg from "../Images/no-img.png";
import { Button } from "@mui/material";


const Sports = () => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { sportsListArray } = useSelector((state) => state.mainReducer);
    const [fulldescription, setFulldescription] = useState();
    const [title, setTitle] = useState();
    useEffect(() => {
        if (sportsListArray?.data?.length) {
            setProducts(sportsListArray.data);
        } else {
            dispatch(getSportsList());
        }
    }, [dispatch, sportsListArray]);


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
                                <Col key={index} xs={12} sm={12} md={6} lg={4} className="mt-3">
                                    <Reveal from="left"
                                        keyframes={[
                                            { opacity: 0, transform: "perspective(800px) rotateY(-80deg)" },
                                            { opacity: 1, transform: "perspective(800px) rotateY(0deg)" },
                                        ]}
                                        duration={700}>
                                        <Card className="hover-shadow sports-card">
                                            <Container>
                                                <Row>
                                                    <Col sm={6} className="ps-0 pe-0">
                                                        <img className="img-fluid" src={data.image || noImg} />
                                                    </Col>
                                                    <Col sm={6} className="mt-sm-0 mt-2">
                                                        <div className="d-flex">
                                                            <div className="title">{data.title}</div>
                                                        </div>
                                                        <div className="description">
                                                            {data.description?.length > 170 ? (
                                                                <>
                                                                    {data.description.slice(0, 170)}...
                                                                    <span onClick={() => openDescriptionModal(data)} className="read-more"> Read More</span>
                                                                </>
                                                            ) : (
                                                                data.description
                                                            )}
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </Container>
                                        </Card>
                                    </Reveal>

                                </Col>
                            )
                        })

                    }


                </Row>
            </Container>

        </>
    )
}

export default Sports;