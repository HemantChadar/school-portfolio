import { Button, TextField } from "@mui/material";
import React, { useContext, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap";
import SendIcon from '@mui/icons-material/Send';
// import logo from "../../Images/7861942-removebg-preview.png"
import { BsCSquare, BsXLg } from "react-icons/bs";
import { NewContext } from "../HelpingTools/ContextProvider";
import { apiCallMethod } from "../HelpingTools/ApiMethods";
import { useNavigate } from "react-router-dom";

const AdminLoginForm = () => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [apiMessage, setApiMessage] = useState("");
    const [buttonColor, setButtonColor] = useState("");
    const navigate = useNavigate();



    const [bodyData, setBodyData] = useState({
        userId: "",
        password: ""
    });




    const handleChange = (e) => {
        const { name, value } = e.target;
        setBodyData({ ...bodyData, [name]: value })
    }


    const handleSubmit = async () => {
        const result = await apiCallMethod("admin-login", bodyData);

        if (result?.error == false) {
            setApiMessage(result.message);
            setShow(true);
            setButtonColor("success");
            sessionStorage.setItem(
                "adminData",
                JSON.stringify(result.data[0])
            );
            navigate("/admin/create-brand-info");

        } else {
            setApiMessage(result.message);
            setShow(true);
            setButtonColor("error");

        }
    }



    return (

        <>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Api Message</Modal.Title>
                </Modal.Header>
                <Modal.Body>{apiMessage}</Modal.Body>
                <Modal.Footer>
                    <Button variant="contained" color={buttonColor} onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            <Container style={{ marginTop: "100px", marginBottom: "200px" }}>
                <Row>
                    <Col md={6} className="mt-3 mx-auto">
                        <Card className="p-2 shadow">
                            <Container>
                                <Row><Col className="h4 text-center mt-3">Admin Login</Col></Row>
                                <Row xs={{ cols: 1 }}>
                                    <Col className="mt-4">
                                        <TextField onChange={handleChange} id="userId" name="userId" label="User Id*" size="small" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="mt-4">
                                        <TextField onChange={handleChange} id="password" name="password" label="Password*" size="small" variant="outlined" fullWidth />
                                    </Col>

                                    <Col className="text-center mt-3 mb-2">
                                        <Button onClick={handleSubmit} endIcon={<SendIcon />} variant="contained" size="small" className="theam-btn">Login</Button>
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
export default AdminLoginForm;