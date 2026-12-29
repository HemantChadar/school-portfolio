
import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Image } from 'primereact/image';
import 'primereact/resources/primereact.css';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import image1 from "../Images/image1.jpg";
import { Button } from "@mui/material";
import GalleryCard from "./GalleryCard";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getGalleryList } from "../redux/action";


const Gallery = () => {

    const { navigate } = useNavigate();
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { galleryListArray } = useSelector((state) => state.mainReducer);
    const [title, setTitle] = useState();
    useEffect(() => {
        if (galleryListArray?.data?.length) {
            setProducts(galleryListArray.data);
        } else {
            dispatch(getGalleryList());
        }
    }, [dispatch, galleryListArray]);






 



    return (
        <>
            <Container className="mt-5 pt-4 mb-4">
                <Row className="mt-5">
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                    <Col sm={4} lg={2} className="text-center h2">Gallery</Col>
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                </Row>
                <Row>
                    {
                        Array.isArray(products) &&  products.map((data) => {
                            return (
                                <Col key={data.id} xs={12} md={6} lg={4} className="mt-3 text-center">
                                    <Image src={data.image} alt="Image" imageStyle={{ height: "300px", width: "100%", objectFit: "cover" }} imageClassName="hover-shadow" width="100%" preview />
                                </Col>
                            )
                        })
                    }
                </Row>
                
            </Container>
        </>
    )
}
export default Gallery;