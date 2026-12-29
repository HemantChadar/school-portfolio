import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap"
import { Avatar, Button, FormControl, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from "@mui/material"
import SendIcon from '@mui/icons-material/Send';
import { apiCallMethod } from "../../HelpingTools/ApiMethods";
import { BiCloudUpload } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getContactInfoDetails, getContactInfoList } from "../../redux/action";


const CreateContactInfo = () => {
    const initialStat = {
        address: "",
        city: "",
        state: "",
        email: "",
        phone: "",
        mobile: "",
        whatsapp: "",
        instagram: "",
        facebook: "",
        website: ""

    }
    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const editId = searchParems.get("edit");
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();

    const dispatch = useDispatch();
    const { contactInfoListArray } = useSelector((state) => state.mainReducer);

    const [bodyData, setBodyData] = useState(initialStat);




    const handleChange = (e) => {
        const { name, value } = e.target;
        setBodyData({ ...bodyData, [name]: value })
    }


    const handleSubmit = async () => {

        const result = await apiCallMethod("add-contact-info", bodyData);

        if (result?.error === false) {
            setResultMessage(result?.message);
            setShow(true);
            dispatch(getContactInfoList());
            setBodyData(initialStat);
        }
    };


    const handleUpdate = async () => {

        const result = await apiCallMethod("update-contact-info", bodyData);
        if (result?.error === false) {
            setResultMessage(result?.message);
            setShow(true);
            dispatch(getContactInfoList());
        }
    };



    useEffect(() => {
        if (editId) {
            if (contactInfoListArray?.data?.length) {
                const newData = contactInfoListArray.data.find((data) => data.id == editId);
                setBodyData(newData);
            } else {
                dispatch(getContactInfoList());
            }
        }
    }, [contactInfoListArray]);
 

    return (
        <>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Contact Info</Modal.Title>
                </Modal.Header>
                <Modal.Body>{resultMessage}</Modal.Body>
                <Modal.Footer>
                    <Button variant="contained" color="success" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            <Container className="mt-2">
                <Row className="mt-2">
                    <Col md={6} className="mt-3 mx-auto">
                        <Card className="p-2 shadow">
                            <Container>
                                <Row className="mt-3">
                                    <Col className="h4 text-center">
                                        {editId ? "Update Contact Info" : "Create Contact Info"}
                                    </Col>
                                </Row>
                                <Row xs={{ cols: 1 }} className="mt-2">

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.address || ""}
                                            onChange={handleChange}
                                            name="address"
                                            label="Address*"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.city || ""}
                                            onChange={handleChange}
                                            name="city"
                                            label="City*"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.state || ""}
                                            onChange={handleChange}
                                            name="state"
                                            label="State*"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.email || ""}
                                            onChange={handleChange}
                                            name="email"
                                            label="Email*"
                                            type="email"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.phone || ""}
                                            onChange={handleChange}
                                            name="phone"
                                            label="Phone"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.mobile || ""}
                                            onChange={handleChange}
                                            name="mobile"
                                            label="Mobile"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.whatsapp || ""}
                                            onChange={handleChange}
                                            name="whatsapp"
                                            label="Whatsapp"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.instagram || ""}
                                            onChange={handleChange}
                                            name="instagram"
                                            label="Instagram URL"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.facebook || ""}
                                            onChange={handleChange}
                                            name="facebook"
                                            label="Facebook URL"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>
                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.website || ""}
                                            onChange={handleChange}
                                            name="website"
                                            label="Website URL"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="text-center mt-3 mb-2">
                                        {editId ? <Button onClick={handleUpdate} endIcon={<SendIcon />} variant="contained" size="small" className="theam-btn">Update</Button> : <Button onClick={handleSubmit} endIcon={<SendIcon />} variant="contained" size="small" className="theam-btn">Submit</Button>

                                        }

                                    </Col>
                                </Row>
                            </Container>
                        </Card>

                    </Col>

                </Row>

            </Container>



        </>
    )
}

export default CreateContactInfo;