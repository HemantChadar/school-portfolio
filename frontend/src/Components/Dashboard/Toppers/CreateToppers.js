import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap"
import { Avatar, Button, FormControl, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from "@mui/material"
import SendIcon from '@mui/icons-material/Send';
import { apiCallMethod } from "../../HelpingTools/ApiMethods";
import { BiCloudUpload } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getToppersDetails, getToppersList } from "../../redux/action";


const CreateToppers = () => {


    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const editId = searchParems.get("edit");
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();

    const dispatch = useDispatch();
    const { toppersListArray } = useSelector((state) => state.mainReducer);

    const [imagePreview, setImagePreview] = useState("");
    const [uploadImage, setUploadImage] = useState(null);
    const [bodyData, setBodyData] = useState({
        id: null,
        name: "",
        class: "",
        marks: null
    });


    const handaleChangeImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            let imgUrl = URL.createObjectURL(file);
            setUploadImage(file);
            setImagePreview(imgUrl);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBodyData({ ...bodyData, [name]: value })
    }


    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("name", bodyData.name);
        formData.append("class", bodyData.class);
        formData.append("marks", bodyData.marks);
        formData.append("image", uploadImage);
        const result = await apiCallMethod("add-toppers", formData);
        console.log("result----", result);
        console.log("uploadImage----", uploadImage);

        if (result?.error == false) {
            setResultMessage(result?.message);
            setShow(true);
            setBodyData({});
             dispatch(getToppersList());
        }
    }


    const handleUpdate = async () => {
        const formData = new FormData();
        formData.append("name", bodyData.name);
        formData.append("class", bodyData.class);
        formData.append("marks", bodyData.marks);
        formData.append("id", editId);

        if (uploadImage instanceof File) {
            formData.append("image", uploadImage);
        }

        const result = await apiCallMethod("update-toppers", formData);
        console.log("result----", result); 

        if (result.error == false) {
            setResultMessage(result.message);
            setShow(true);
            dispatch(getToppersList());
        }
    }

 


    useEffect(() => {
        if (editId) {
            if (toppersListArray) {
                const newData = toppersListArray.data.find(num => num.id == editId);
                console.log("toppersListArray----1", newData);
                setBodyData(newData);
                setImagePreview(newData.image);
                setUploadImage(null);

            } else {
                dispatch(getToppersList());
            }
        }

    }, [toppersListArray]);






    return (
        <>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Topper</Modal.Title>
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
                                    <Col className="h4 text-center">Create Toppers</Col>
                                </Row>
                                <Row xs={{ cols: 1 }} className="mt-2">


                                    <Col className="mt-2">
                                        <TextField value={bodyData?.name || ""} onChange={handleChange} id="name" name="name" label="Name*" size="small" variant="outlined" fullWidth />
                                    </Col>

                                    <Col className="mt-4">
                                        <FormControl fullWidth size="small" variant="outlined">
                                            <InputLabel id="demo-simple-select-label">Select Class</InputLabel>
                                            <Select
                                                value={bodyData?.class || ""}
                                                labelId="demo-simple-select-label"
                                                id="class"
                                                name="class"
                                                label="Class"
                                                onChange={handleChange}
                                                style={{ textAlign: "left" }}>
                                                <MenuItem value={1}>1</MenuItem>
                                                <MenuItem value={2}>2</MenuItem>
                                                <MenuItem value={3}>3</MenuItem>
                                                <MenuItem value={4}>4</MenuItem>
                                                <MenuItem value={5}>5</MenuItem>
                                                <MenuItem value={6}>6</MenuItem>
                                                <MenuItem value={7}>7</MenuItem>
                                                <MenuItem value={8}>8</MenuItem>
                                                <MenuItem value={9}>9</MenuItem>
                                                <MenuItem value={10}>10</MenuItem>
                                                <MenuItem value={11}>11</MenuItem>
                                                <MenuItem value={12}>12</MenuItem>

                                            </Select>
                                        </FormControl>
                                    </Col>

                                    <Col className="mt-4">
                                        <TextField value={bodyData?.marks || ""} onChange={handleChange} id="marks" name="marks" label="Marks*" size="small" variant="outlined" fullWidth />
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

export default CreateToppers;