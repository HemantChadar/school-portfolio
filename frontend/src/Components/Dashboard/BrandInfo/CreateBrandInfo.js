import React, { useEffect, useState } from "react";
import { Card, Col, Container, Modal, Row } from "react-bootstrap"
import { Avatar, Button, FormControl, InputLabel, MenuItem, Select, TextareaAutosize, TextField } from "@mui/material"
import SendIcon from '@mui/icons-material/Send';
import { apiCallMethod } from "../../HelpingTools/ApiMethods";
import { BiCloudUpload } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getBrandInfoList } from "../../redux/action";


const CreateBrandInfo = () => {

    const initialState = {
        brandName: "",
        ourSchoolDescription: "",
        aboutUs: "",
        aboutUsDescription: "",
        ourMitionDescription: "",
        director: "",
        directorQualification: "",
        directorDescription: "",
        academictitle: "",
        academicDiscription: ""
    }

    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const editId = searchParems.get("edit");
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();

    const dispatch = useDispatch();
    const { brandInfoListArray } = useSelector((state) => state.mainReducer);

    const [imagePreview, setImagePreview] = useState("");
    const [uploadImage, setUploadImage] = useState("");

    const [bodyData, setBodyData] = useState(initialState);

    // Images
    const [ourSchoolImage, setOurSchoolImage] = useState(null);
    const [ourMitionImage, setOurMitionImage] = useState(null);
    const [directorImage, setDirectorImage] = useState(null);
    const [logo, setLogo] = useState(null);

    // Image Preview
    const [ourSchoolPreview, setOurSchoolPreview] = useState("");
    const [ourMitionPreview, setOurMitionPreview] = useState("");
    const [directorPreview, setDirectorPreview] = useState("");
    const [logoPreview, setLogoPreview] = useState("");

    // Our School Image
    const handleOurSchoolImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setOurSchoolImage(file);
            setOurSchoolPreview(URL.createObjectURL(file));
        }
    };

    // Mission Image
    const handleOurMitionImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setOurMitionImage(file);
            setOurMitionPreview(URL.createObjectURL(file));
        }
    };

    // Director Image
    const handleDirectorImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setDirectorImage(file);
            setDirectorPreview(URL.createObjectURL(file));
        }
    };

    // Logo
    const handleLogoImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setLogo(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };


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
        formData.append("brandName", bodyData.brandName);
        formData.append("ourSchoolDescription", bodyData.ourSchoolDescription);
        formData.append("aboutUs", bodyData.aboutUs);
        formData.append("aboutUsDescription", bodyData.aboutUsDescription);
        formData.append("ourMitionDescription", bodyData.ourMitionDescription);
        formData.append("director", bodyData.director);
        formData.append("directorQualification", bodyData.directorQualification);
        formData.append("directorDescription", bodyData.directorDescription);
        formData.append("academictitle", bodyData.academictitle);
        formData.append("academicDiscription", bodyData.academicDiscription);
        // Images
        formData.append("ourSchoolImage", ourSchoolImage);
        formData.append("ourMitionImage", ourMitionImage);
        formData.append("directorImage", directorImage);
        formData.append("logo", logo);
        const result = await apiCallMethod("add-brand-info", formData);


        if (result?.error === false) {

            setResultMessage(result?.message);
            setShow(true);
            dispatch(getBrandInfoList());
            setBodyData(initialState);

            setOurSchoolImage(null);
            setOurMitionImage(null);
            setDirectorImage(null);
            setLogo(null);
        }
    };

    const handleUpdate = async () => {
        const formData = new FormData();
        formData.append("id", editId);
        formData.append("brandName", bodyData.brandName);
        formData.append("ourSchoolDescription", bodyData.ourSchoolDescription);
        formData.append("aboutUs", bodyData.aboutUs);
        formData.append("aboutUsDescription", bodyData.aboutUsDescription);
        formData.append("ourMitionDescription", bodyData.ourMitionDescription);
        formData.append("director", bodyData.director);
        formData.append("directorQualification", bodyData.directorQualification);
        formData.append("directorDescription", bodyData.directorDescription);
        formData.append("academictitle", bodyData.academictitle);
        formData.append("academicDiscription", bodyData.academicDiscription);
        // Images
        if (ourSchoolImage) {formData.append("ourSchoolImage", ourSchoolImage)}
        if (ourMitionImage) {formData.append("ourMitionImage", ourMitionImage)}
        if (directorImage) {formData.append("directorImage", directorImage)}
        if (logo) {formData.append("logo", logo)}
        const result = await apiCallMethod("update-brand-info",formData);
        console.log("result----", result);

        if (result?.error === false) {
            dispatch(getBrandInfoList());
            setResultMessage(result.message);
            setShow(true);
        }

    };


    useEffect(() => {
        if (!editId == null) {
            dispatch(getBrandInfoList());
        }
    }, [dispatch, editId]);


    useEffect(() => {
        if (editId) {
            if (brandInfoListArray) {
                const newData = brandInfoListArray.data.find(num => num.id == editId);

                console.log("brandInfoListArray----1", newData);

                setBodyData(newData);
                setOurSchoolPreview(newData.ourSchoolImage || "");
                setOurMitionPreview(newData.ourMitionImage || "");
                setDirectorPreview(newData.directorImage || "");
                setLogoPreview(newData.logo || "");

            } else {
                dispatch(getBrandInfoList());
            }
        }


    }, [brandInfoListArray]);



 


    return (
        <>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Brand Info</Modal.Title>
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
                                    <Col className="h4 text-center">Create Brand Info</Col>
                                </Row>
                                <Row xs={{ cols: 1 }} className="mt-2">

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.brandName || ""}
                                            onChange={handleChange}
                                            name="brandName"
                                            label="Brand Name"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.ourSchoolDescription || ""}
                                            onChange={handleChange}
                                            name="ourSchoolDescription"
                                            label="Our School Description"
                                            multiline
                                            rows={3}
                                            fullWidth
                                        />
                                    </Col>

                                    {/* Our School Image */}

                                    <Col className="mt-4 text-center">
                                        <div className="mb-1">
                                            <label className="upload-file-label" htmlFor="ourSchoolImage">
                                                <span className="d-flex">
                                                    <BiCloudUpload size={23} />
                                                    Upload Our School Image
                                                </span>
                                            </label>

                                            <input
                                                onChange={handleOurSchoolImage}
                                                hidden
                                                type="file"
                                                id="ourSchoolImage"
                                                className="form-control"
                                            />
                                        </div>
                                    </Col>

                                    {
                                        ourSchoolPreview &&
                                        <Col className="mt-3">
                                            <img
                                                className="img-fluid upload-image-preview"
                                                src={ourSchoolPreview}
                                                alt=""
                                            />
                                        </Col>
                                    }

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.aboutUs || ""}
                                            onChange={handleChange}
                                            name="aboutUs"
                                            label="About Us Title"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.aboutUsDescription || ""}
                                            onChange={handleChange}
                                            name="aboutUsDescription"
                                            label="About Us Description"
                                            multiline
                                            rows={3}
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.ourMitionDescription || ""}
                                            onChange={handleChange}
                                            name="ourMitionDescription"
                                            label="Our Mission Description"
                                            multiline
                                            rows={3}
                                            fullWidth
                                        />
                                    </Col>

                                    {/* Mission Image */}

                                    <Col className="mt-4 text-center">
                                        <div className="mb-1">
                                            <label className="upload-file-label" htmlFor="ourMitionImage">
                                                <span className="d-flex">
                                                    <BiCloudUpload size={23} />
                                                    Upload Mission Image
                                                </span>
                                            </label>

                                            <input
                                                onChange={handleOurMitionImage}
                                                hidden
                                                type="file"
                                                id="ourMitionImage"
                                                className="form-control"
                                            />
                                        </div>
                                    </Col>

                                    {
                                        ourMitionPreview &&
                                        <Col className="mt-3">
                                            <img
                                                className="img-fluid upload-image-preview"
                                                src={ourMitionPreview}
                                                alt=""
                                            />
                                        </Col>
                                    }

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.director || ""}
                                            onChange={handleChange}
                                            name="director"
                                            label="Director Name"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.directorQualification || ""}
                                            onChange={handleChange}
                                            name="directorQualification"
                                            label="Director Qualification"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.directorDescription || ""}
                                            onChange={handleChange}
                                            name="directorDescription"
                                            label="Director Description"
                                            multiline
                                            rows={3}
                                            fullWidth
                                        />
                                    </Col>

                                    {/* Director Image */}

                                    <Col className="mt-4 text-center">
                                        <div className="mb-1">
                                            <label className="upload-file-label" htmlFor="directorImage">
                                                <span className="d-flex">
                                                    <BiCloudUpload size={23} />
                                                    Upload Director Image
                                                </span>
                                            </label>

                                            <input
                                                onChange={handleDirectorImage}
                                                hidden
                                                type="file"
                                                id="directorImage"
                                                className="form-control"
                                            />
                                        </div>
                                    </Col>

                                    {
                                        directorPreview &&
                                        <Col className="mt-3">
                                            <img
                                                className="img-fluid upload-image-preview"
                                                src={directorPreview}
                                                alt=""
                                            />
                                        </Col>
                                    }

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.academictitle || ""}
                                            onChange={handleChange}
                                            name="academictitle"
                                            label="Academic Title"
                                            size="small"
                                            fullWidth
                                        />
                                    </Col>

                                    <Col className="mt-3">
                                        <TextField
                                            value={bodyData?.academicDiscription || ""}
                                            onChange={handleChange}
                                            name="academicDiscription"
                                            label="Academic Description"
                                            multiline
                                            rows={3}
                                            fullWidth
                                        />
                                    </Col>

                                    {/* Logo */}

                                    <Col className="mt-4 text-center">
                                        <div className="mb-1">
                                            <label className="upload-file-label" htmlFor="logo">
                                                <span className="d-flex">
                                                    <BiCloudUpload size={23} />
                                                    Upload Logo
                                                </span>
                                            </label>

                                            <input
                                                onChange={handleLogoImage}
                                                hidden
                                                type="file"
                                                id="logo"
                                                className="form-control"
                                            />
                                        </div>
                                    </Col>

                                    {
                                        logoPreview &&
                                        <Col className="mt-3">
                                            <img
                                                className="img-fluid upload-image-preview"
                                                src={logoPreview}
                                                alt=""
                                            />
                                        </Col>
                                    }

                                    <Col className="text-center mt-4 mb-2">
                                        {
                                            editId ? (
                                                <Button
                                                    onClick={handleUpdate}
                                                    endIcon={<SendIcon />}
                                                    variant="contained"
                                                    size="small"
                                                    className="theam-btn"
                                                >
                                                    Update
                                                </Button>
                                            ) : (
                                                <Button
                                                    onClick={handleSubmit}
                                                    endIcon={<SendIcon />}
                                                    variant="contained"
                                                    size="small"
                                                    className="theam-btn"
                                                >
                                                    Submit
                                                </Button>
                                            )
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

export default CreateBrandInfo;