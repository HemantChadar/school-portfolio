import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap";
import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";
import image1 from "../Images/image1.jpg"
import { useDispatch, useSelector } from "react-redux";
import { getNewsList, getToppersList } from "../redux/action";
import userimg from "../Images/user-image.png"
import { Button } from "@mui/material";




const Notification = () => {
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { newsListArray } = useSelector((state) => state.mainReducer);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [fulldescription, setFulldescription] = useState();
    const [title, setTitle] = useState();
    useEffect(() => {
        if (newsListArray?.data?.length) {
            setProducts(newsListArray.data);
        } else {
            dispatch(getNewsList());
        }
    }, [dispatch, newsListArray]);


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


            <div className="">
                <Marquee pauseOnHover={true} className="notification-box">
                    <Container className="">
                        <Row>
                            {/* <Col className="marquee-item">
                                <img src={image1} className="img-fluid w-h-100 img-cover rounded" />
                            </Col> */}
                            {
                                Array.isArray(products) && products.map((data,index) => {
                                    return (
                                        data.type == "image" ? <Col key={index} className="marquee-item">
                                            <img src={data.image} className="img-fluid w-h-100 img-cover rounded" />
                                        </Col> :
                                            <Col key={index} className="marquee-item">
                                                <Card className="news-card">
                                                    <Card.Body className="p-1">
                                                        <Row>
                                                            <Col xs={12}>
                                                                <div className="news-heading">{data.title}</div>
                                                            </Col>
                                                            <Col xs={12}>
                                                                <div className="news-description">
                                                                    {data.description?.length > 100 ? (
                                                                        <>
                                                                            {data.description.slice(0, 100)}...
                                                                            <span onClick={() => openDescriptionModal(data)} className="read-more"> Read More</span>
                                                                        </>
                                                                    ) : (
                                                                        data.description
                                                                    )}
                                                                </div>
                                                            </Col>
                                                        </Row>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                    )
                                })
                            }
                        </Row>
                    </Container>
                </Marquee>
            </div>
        </>
    )
}
export default Notification