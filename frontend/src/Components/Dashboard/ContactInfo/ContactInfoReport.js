import React, { useEffect, useState } from "react";
import { apiCallMethod, getApiCallMethod } from "../../HelpingTools/ApiMethods";
import { useDispatch, useSelector } from "react-redux";
import { getContactInfoList } from "../../redux/action";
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


const ContactInfoReport = () => {

    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const [loadData, setLoadData] = useState(1);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();
    const dispatch = useDispatch();
    const { contactInfoListArray } = useSelector((state) => state.mainReducer);


    useEffect(() => {
        if (contactInfoListArray?.data?.length) {
            setGetDataList(contactInfoListArray.data);
        } else {
            dispatch(getContactInfoList());
        }
    }, [dispatch, contactInfoListArray]);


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
        const result = await getApiCallMethod("delete-contact-info", { id: id });
        console.log("result----", result);
        if (result.error === false) {
            setResultMessage(result.message);
            setShow(true);
            dispatch(getContactInfoList());
        }
    }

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

            <Container className="mt-3">

                <Row>
                    <Col>
                        <h5>Contact Info Report</h5>
                    </Col>
                </Row>

                <Row className="mt-2">
                    <Col>

                        <TableContainer component={Paper}>
                            <Table sx={{ minWidth: 1700 }} aria-label="customized table">
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell>S. No.</StyledTableCell>
                                        <StyledTableCell>Address</StyledTableCell>
                                        <StyledTableCell>City</StyledTableCell>
                                        <StyledTableCell>State</StyledTableCell>
                                        <StyledTableCell>Email</StyledTableCell>
                                        <StyledTableCell>Phone</StyledTableCell>
                                        <StyledTableCell>Mobile</StyledTableCell>
                                        <StyledTableCell>Whatsapp</StyledTableCell>
                                        <StyledTableCell>Instagram</StyledTableCell>
                                        <StyledTableCell>Facebook</StyledTableCell>
                                        <StyledTableCell>Website</StyledTableCell>
                                        <StyledTableCell align="center">Action</StyledTableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {Array.isArray(getDataList) &&
                                        getDataList.map((data) => (
                                            <StyledTableRow key={data.id}>
                                                <StyledTableCell>{data.id}</StyledTableCell>

                                                <StyledTableCell>
                                                    {data.address}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.city}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.state}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.email}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.phone}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.mobile}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.whatsapp}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.instagram}
                                                </StyledTableCell>

                                                <StyledTableCell>
                                                    {data.facebook}
                                                </StyledTableCell>
                                                <StyledTableCell>
                                                    <a
                                                        href={data.website}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {data.website}
                                                    </a>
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
                                                            navigate(`/admin/create-contact-info/?edit=${data.id}`)
                                                        }
                                                    >
                                                        Update
                                                    </Button>
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Col>
                </Row>
            </Container>


        </>
    )
}
export default ContactInfoReport;