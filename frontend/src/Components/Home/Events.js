import react, { useEffect, useState } from "react"
import { Col, Container, Row } from "react-bootstrap";
import img1 from "../Images/image1.jpg"
import img2 from "../Images/image1.jpg"
import img3 from "../Images/image1.jpg"
import { useDispatch, useSelector } from "react-redux";
import { getEventList } from "../redux/action";
import userimg from "../Images/user-image.png"
import { Button } from "@mui/material";
import noImg from "../Images/no-img.png"

const Events = () => {

    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { eventListArray } = useSelector((state) => state.mainReducer);
    const [fulldescription, setFulldescription] = useState();
    const [title, setTitle] = useState();
    useEffect(() => {
        if (eventListArray?.data?.length) {
            setProducts(eventListArray.data);
        } else {
            dispatch(getEventList());
        }
    }, [dispatch, eventListArray]);







    return (
        <>
            <Container>
                <Row>

                    {
                        Array.isArray(products) && products.map((data,index) => {
                            return (
                                <Col key={index} xs={12} sm={6} lg={4} className="mt-2">
                                    <div className="events_card">
                                        <img className="img-fluid w-h-100 img-cover" src={data.image || noImg} />
                                        {/* <div className="evens_title">{data.title}</div> */}
                                        <div className="events_card__content">
                                            <p className="events_card__title">{data.title}</p>
                                            <p className="events_card__description">{data.description}</p>
                                        </div>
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
export default Events;