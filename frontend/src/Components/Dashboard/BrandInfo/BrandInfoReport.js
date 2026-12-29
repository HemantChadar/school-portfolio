import React, { useEffect, useState } from "react";
import { apiCallMethod, getApiCallMethod } from "../../HelpingTools/ApiMethods";
import { useDispatch, useSelector } from "react-redux";
import { getBrandInfoList } from "../../redux/action";
import { Col, Container, Modal, Row } from "react-bootstrap";

import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button } from "@mui/material";
import { BiPencil, BiTrash } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import noImg from "../../Images/no-img.png"


const BrandInfoReport = () => {

    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const [loadData, setLoadData] = useState(1);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();
    const dispatch = useDispatch();
    const { brandInfoListArray } = useSelector((state) => state.mainReducer);


    useEffect(() => {
        if (brandInfoListArray) {
            setGetDataList(brandInfoListArray.data);
        } else {
            dispatch(getBrandInfoList());
        }
    }, [dispatch, brandInfoListArray]);

 

    console.log("brandInfoListArray----", brandInfoListArray);



    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: theme.palette.common.black,
            color: theme.palette.common.white,
        },
        [`&.${tableCellClasses.body}`]: {
            fontSize: 14,
        },
    }));

    const StyledTableRow = styled(TableRow)(({ theme }) => ({
        '&:nth-of-type(odd)': {
            backgroundColor: theme.palette.action.hover,
        },
        // hide last border
        '&:last-child td, &:last-child th': {
            border: 0,
        },
    }));





    const handleDelete = async (id) => {
        const result = await getApiCallMethod("delete-brand-info", { id: id });
        if (result.error === false) {
            setResultMessage(result.message);
            setShow(true);
            dispatch(getBrandInfoList());
        }
    }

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

            <Container className="mt-3">

                <Row>
                    <Col>
                        <h5>Brand Info Report</h5>
                    </Col>
                </Row>

                <Row className="mt-2">
                    <Col>

                        <TableContainer component={Paper}>
                            <Table sx={{ minWidth: 2500 }} aria-label="customized table">
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell>S. No.</StyledTableCell>

                                        <StyledTableCell>Brand Name</StyledTableCell>

                                        <StyledTableCell>School Description</StyledTableCell>
                                        <StyledTableCell>School Image</StyledTableCell>

                                        <StyledTableCell>About Us</StyledTableCell>
                                        <StyledTableCell>About Us Description</StyledTableCell>

                                        <StyledTableCell>Mission Description</StyledTableCell>
                                        <StyledTableCell>Mission Image</StyledTableCell>

                                        <StyledTableCell>Director</StyledTableCell>
                                        <StyledTableCell>Qualification</StyledTableCell>
                                        <StyledTableCell>Director Description</StyledTableCell>
                                        <StyledTableCell>Director Image</StyledTableCell>

                                        <StyledTableCell>Academic Title</StyledTableCell>
                                        <StyledTableCell>Academic Description</StyledTableCell>

                                        <StyledTableCell>Logo</StyledTableCell>

                                        <StyledTableCell align="center">Action</StyledTableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>

                                    {
                                        Array.isArray(getDataList) &&
                                        getDataList.map((data) => (
                                            <StyledTableRow key={data.id}>

                                                <StyledTableCell>
                                                    {data.id}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.brandName}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <div style={{ maxWidth: "250px" }}>
                                                        {data.ourSchoolDescription}
                                                    </div>
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <img
                                                        src={data.ourSchoolImage || noImg}
                                                        alt=""
                                                        style={{
                                                            height: "80px",
                                                            width: "80px",
                                                            objectFit: "contain"
                                                        }}
                                                    />
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.aboutUs}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <div style={{ maxWidth: "250px" }}>
                                                        {data.aboutUsDescription}
                                                    </div>
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <div style={{ maxWidth: "250px" }}>
                                                        {data.ourMitionDescription}
                                                    </div>
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <img
                                                        src={data.ourMitionImage || noImg}
                                                        alt=""
                                                        style={{
                                                            height: "80px",
                                                            width: "80px",
                                                            objectFit: "contain"
                                                        }}
                                                    />
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.director}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.directorQualification}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <div style={{ maxWidth: "250px" }}>
                                                        {data.directorDescription}
                                                    </div>
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <img
                                                        src={data.directorImage || noImg}
                                                        alt=""
                                                        style={{
                                                            height: "80px",
                                                            width: "80px",
                                                            objectFit: "contain"
                                                        }}
                                                    />
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.academictitle}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <div style={{ maxWidth: "250px" }}>
                                                        {data.academicDiscription}
                                                    </div>
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    <img
                                                        src={data.logo || noImg}
                                                        alt=""
                                                        style={{
                                                            height: "80px",
                                                            width: "80px",
                                                            objectFit: "contain"
                                                        }}
                                                    />
                                                </StyledTableCell>

                                                <StyledTableCell align="center">
                                                    <Button
                                                        variant="contained"
                                                        color="error"
                                                        className="me-2"
                                                        endIcon={<BiTrash />}
                                                        onClick={() => handleDelete(data.id)}
                                                    >
                                                        Delete
                                                    </Button>

                                                    <Button
                                                        variant="contained"
                                                        color="warning"
                                                        endIcon={<BiPencil />}
                                                        onClick={() =>
                                                            navigate(`/admin/create-brand-info/?edit=${data.id}`)
                                                        }
                                                    >
                                                        Update
                                                    </Button>
                                                </StyledTableCell>

                                            </StyledTableRow>
                                        ))
                                    }

                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Col>
                </Row>
            </Container>


        </>
    )
}
export default BrandInfoReport;