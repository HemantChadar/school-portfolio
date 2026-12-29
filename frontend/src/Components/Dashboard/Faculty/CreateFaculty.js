import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap"
import { Avatar, Button, FormControl, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from "@mui/material"
import SendIcon from '@mui/icons-material/Send';
import { apiCallMethod } from "../../HelpingTools/ApiMethods";
import { BiCloudUpload } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getFacultyDetails, getFacultyList } from "../../redux/action";


const CreateFaculty = () => {


    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const editId = searchParems.get("edit");
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();

    const dispatch = useDispatch();
    const { facultyListArray } = useSelector((state) => state.mainReducer);

    const [imagePreview, setImagePreview] = useState("");
    const [uploadImage, setUploadImage] = useState("");

    const [bodyData, setBodyData] = useState({
        name: "",
        designation: ""
    });


    const handaleChangeImage = (e) => {
        let imgUrl = URL.createObjectURL(e.target.files[0])
        setUploadImage(e.target.files[0])
        setImagePreview(imgUrl);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBodyData({ ...bodyData, [name]: value })
    }


    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("name", bodyData.name);
        formData.append("designation", bodyData.designation);
        formData.append("image", uploadImage);
        const result = await apiCallMethod("add-faculty", formData);

        if (result?.error == false) {
            setResultMessage(result?.message);
            setShow(true);
            setBodyData(null);
            setImagePreview(null);
            dispatch(getFacultyList());
        }
    }


    const handleUpdate = async () => {
        const formData = new FormData();
        formData.append("name", bodyData.name);
        formData.append("designation", bodyData.designation);
        formData.append("id", editId);
        formData.append("image", uploadImage);

        const result = await apiCallMethod("update-faculty", formData);
        if (result.error == false) {
            setResultMessage(result.message);
            setShow(true);
            dispatch(getFacultyList());
        }
    }




    useEffect(() => {
        if (editId) {
            if (facultyListArray) {
                const NewData = facultyListArray.data.find((data) => data.id == editId);
                setBodyData(NewData);
                setImagePreview(NewData.image)
            } else {
                dispatch(getFacultyList());
            }
        }

    }, [facultyListArray]);



    return (
        <>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Faculty</Modal.Title>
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
                                    <Col className="h4 text-center">Create Faculty</Col>
                                </Row>
                                <Row xs={{ cols: 1 }} className="mt-2">

                                    <Col className="mt-4">
                                        <TextField value={bodyData?.name || ""} onChange={handleChange} id="name" name="name" label="Name*" size="small" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="mt-4">
                                        <TextField value={bodyData?.designation || ""} onChange={handleChange} id="designation" name="designation" label="Designation*" size="small" variant="outlined" fullWidth />
                                    </Col>
                                    <Col className="mt-4 text-center">
                                        <div className="mb-1">
                                            <label className="upload-file-label" htmlFor="uploadimg" >
                                                <span className="d-flex"><BiCloudUpload size={23} />
                                                    Upload Image</span>
                                            </label>
                                            <input onChange={handaleChangeImage} hidden required type="file" id="uploadimg" className="form-control" />
                                        </div>
                                    </Col>


                                    {
                                        imagePreview ? <Col className="mt-3">
                                            <img className="img-fluid upload-image-preview" src={imagePreview} />
                                        </Col> : ""
                                    }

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

export default CreateFaculty;