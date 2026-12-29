import { Textarea } from "@mui/joy"
import { Avatar, Button, TextField } from "@mui/material"
import react, { useEffect, useState } from "react"
import { Card, Col, Container, Row } from "react-bootstrap"
import { BsFillGeoAltFill } from "react-icons/bs";
import { BsFillEnvelopeFill } from "react-icons/bs";
import { BsFillTelephoneFill } from "react-icons/bs";
import { BsFillPhoneFill } from "react-icons/bs";
import { BsWhatsapp } from "react-icons/bs";
import { BsGlobe } from "react-icons/bs";
import { BsFillSendFill } from "react-icons/bs";
import image1 from "../Images/image1.jpg";
import SendIcon from '@mui/icons-material/Send';
import { getContactInfoDetails } from "../redux/action";
import { useDispatch, useSelector } from "react-redux";
const Contact = () => {


    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { contactInfoDetailsArray } = useSelector((state) => state.mainReducer);
    const [contactInfo, setContactInfo] = useState([  ])


    useEffect(() => {
        dispatch(getContactInfoDetails({ id: 1 }));
    }, [dispatch]);

    const infoItem = [
        {
            id: 1,
            icon: <BsFillGeoAltFill color="" size={25} />,
            name: products.address,
        },
        {
            id: 2,
            icon: <BsFillEnvelopeFill color="" size={25} />,
            name: products.email,
        },
        {
            id: 3,
            icon: <BsFillTelephoneFill color="" size={25} />,
            name: products.phone,
        },
        {
            id: 4,
            icon: <BsFillPhoneFill color="" size={25} />,
            name: products.mobile,
        },
        {
            id: 5,
            icon: <BsWhatsapp color="" size={25} />,
            name: products.whatsapp,
        },
        {
            id: 6,
            icon: <BsGlobe color="" size={25} />,
            name: products.website,
        }
    ]

    useEffect(() => {
        if (contactInfoDetailsArray?.data) {
            setProducts(contactInfoDetailsArray.data);
            setContactInfo(infoItem);
        }
    }, [contactInfoDetailsArray]);

 

    return (
        <>

            <Container className="mt-5 pt-4">
                <Row className="mt-5">
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                    <Col sm={4} lg={2} className="text-center h2">Contact Us</Col>
                    <Col sm={4} lg={5}><hr className="title-hr" /></Col>
                </Row>

                <Row className="mt-2 mb-5">
                    <Col md={6} className="mt-3">
                        <Card className="p-2 shadow">
                            <Container>
                                <Row><Col className="h4 text-center mt-3">Submit Your Query</Col></Row>
                                <Row xs={{ cols: 1 }}>
                                    <Col className="mt-4">
                                        <TextField id="outlined-basic" label="Name*" size="small" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="mt-4">
                                        <TextField id="outlined-basic" label="Mobile*" size="small" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="mt-4">
                                        <TextField id="outlined-basic" label="Email" size="small" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="mt-4">
                                        <TextField id="outlined-basic" label="Subject*" size="small" variant="outlined" fullWidth />
                                    </Col>

                                    <Col className="mt-4">
                                        <TextField id="outlined-basic" label="Message*" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="text-center mt-3 mb-2">
                                        <Button endIcon={<SendIcon />} variant="contained" size="small" className="theam-btn">Submit</Button>
                                    </Col>
                                </Row>
                            </Container>
                        </Card>

                    </Col>
                    <Col md={6} className="mt-3">
                        <Card className="shadow p-2">
                            <Container>
                                <Row>
                                    <Col className="h4 text-center mt-3"> Contact Info </Col>
                                </Row>
                                <Row xs={{ cols: 1 }}>
                                    <Col>
                                        <Container className="mb-5 ">
                                            {
                                                products && contactInfo && Array.isArray(contactInfo) && contactInfo.map((data) => {
                                                    return (
                                                        <Row key={data.id} className="mt-3">
                                                            <Col className="" xs={3} md={2}>
                                                                <div>
                                                                    <Avatar className="ms-auto me-auto" sx={{ bgcolor: 'var(--primary)' }}>
                                                                        {data.icon}
                                                                    </Avatar>
                                                                </div>
                                                            </Col>
                                                            <Col xs={9} md={10} className="ps-0">
                                                                <div className="mt-1">{data.name}</div>
                                                            </Col>
                                                        </Row>
                                                    )
                                                })
                                            }

                                        </Container>
                                    </Col>
                                </Row>
                            </Container>
                        </Card>
                    </Col>
                </Row>
{/* 
                <Row className="mt-5 mb-4">
                    <Col>
                        <Card>
                            <img src={image1} className="img-fluid" />

                        </Card>
                    </Col>
                </Row> */}
            </Container>

        </>
    )

}
export default Contact;