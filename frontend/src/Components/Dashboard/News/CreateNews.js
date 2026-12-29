import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap"
import { Avatar, Button, FormControl, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from "@mui/material"
import SendIcon from '@mui/icons-material/Send';
import { apiCallMethod } from "../../HelpingTools/ApiMethods";
import { BiCloudUpload } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getNewsList } from "../../redux/action";


const CreateNews = () => {


    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const editId = searchParems.get("edit");
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();

    const dispatch = useDispatch();
    const { newsListArray } = useSelector((state) => state.mainReducer);

    const [imagePreview, setImagePreview] = useState("");
    const [uploadImage, setUploadImage] = useState("");

    const [bodyData, setBodyData] = useState({
        type: "text",
        title: "",
        description: ""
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
        formData.append("type", bodyData.type);
        formData.append("title", bodyData.title);
        formData.append("description", bodyData.description);
        formData.append("image", uploadImage);
        const result = await apiCallMethod("add-news", formData);

        if (result?.error == false) {
            setResultMessage(result?.message);
            setShow(true);
            setBodyData(null);
            dispatch(getNewsList());
        }
    }


    const handleUpdate = async () => {
        const formData = new FormData();
        if (bodyData.type == "text") {
            formData.append("title", bodyData.title);
            formData.append("description", bodyData.description);
            formData.append("image", null);

        } else {
            formData.append("title", "");
            formData.append("description", "");
            formData.append("image", uploadImage);
        }
        formData.append("type", bodyData.type);
        formData.append("id", editId);

        const result = await apiCallMethod("update-news", formData);
        if (result.error == false) {
            setResultMessage(result.message);
            setShow(true);
            dispatch(getNewsList());
        }
    }
 
    useEffect(() => {
        if (editId) {
            if (newsListArray) {
                const newData = newsListArray.data.find((data) => data.id == editId);
                setBodyData(newData);
                setImagePreview(newData.image)
            } else {
                dispatch(getNewsList());
            }
        }

    }, [newsListArray]);
 
 




    return (
        <>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>News</Modal.Title>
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
                                    <Col className="h4 text-center">Create News</Col>
                                </Row>
                                <Row xs={{ cols: 1 }} className="mt-2">



                                    <Col className="mt-4">
                                        <FormControl fullWidth size="small" variant="outlined">
                                            <InputLabel id="demo-simple-select-label">News Type</InputLabel>
                                            <Select
                                                value={bodyData?.type || ""}
                                                labelId="demo-simple-select-label"
                                                id="type"
                                                name="type"
                                                label="Type"
                                                onChange={handleChange}
                                                style={{ textAlign: "left" }}>
                                                <MenuItem value={"text"}>Text</MenuItem>
                                                <MenuItem value={"image"}>Image</MenuItem>

                                            </Select>
                                        </FormControl>
                                    </Col>

                                    {
                                        bodyData?.type == "text" || bodyData == null ? <>
                                            <Col className="mt-4">
                                                <TextField value={bodyData?.title || ""} onChange={handleChange} id="title" name="title" label="Title*" size="small" variant="outlined" fullWidth />
                                            </Col>
                                            <Col className="mt-4">
                                                <TextField value={bodyData?.description || ""} onChange={handleChange} id="description" name="description" label="Description*" size="small" variant="outlined" fullWidth />
                                            </Col>
                                        </> : <Col className="mt-4 text-center">
                                            <div className="mb-1">
                                                <label className="upload-file-label" htmlFor="uploadimg" >
                                                    <span className="d-flex"><BiCloudUpload size={23} />
                                                        Upload Image</span>
                                                </label>
                                                <input onChange={handaleChangeImage} hidden required type="file" id="uploadimg" className="form-control" />
                                            </div>
                                        </Col>
                                    }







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

export default CreateNews;