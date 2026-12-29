import React, { useEffect, useState } from "react";
import { apiCallMethod, getApiCallMethod } from "../../HelpingTools/ApiMethods";
import { useDispatch, useSelector } from "react-redux";
import { getEventList, getNewsList, getToppersDetails, getToppersList } from "../../redux/action";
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


const EventReport = () => {

    const [getDataList, setGetDataList] = useState();
    const navigate = useNavigate();
    const [searchParems, setSearchParems] = useSearchParams();
    const [loadData, setLoadData] = useState(1);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [resultMessage, setResultMessage] = useState();
    const dispatch = useDispatch();
    const { eventListArray } = useSelector((state) => state.mainReducer);


    useEffect(() => {
        if (eventListArray?.data?.length) {
            setGetDataList(eventListArray.data);
        } else {
            dispatch(getEventList());
        }
    }, [dispatch, eventListArray]);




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
        const result = await getApiCallMethod("delete-event", { id: id });
        if (result.error === false) {
            setResultMessage(result.message);
            setShow(true);
            dispatch(getEventList());
        }
    }

    return (

        <>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Event</Modal.Title>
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
                        <h5>Event Report</h5>
                    </Col>
                </Row>

                <Row className="mt-2">
                    <Col>

                        <TableContainer component={Paper}>
                            <Table sx={{ minWidth: 880 }} aria-label="customized table">
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell>S. No.</StyledTableCell>
                                        <StyledTableCell align="right">Type</StyledTableCell>
                                        <StyledTableCell align="right">Title</StyledTableCell>
                                        <StyledTableCell align="left">Description</StyledTableCell>
                                        <StyledTableCell align="right">Image</StyledTableCell>
                                        <StyledTableCell align="right">Action</StyledTableCell>

                                    </TableRow>
                                </TableHead>
                                <TableBody>

                                    {
                                        Array.isArray(getDataList) && getDataList.map((data) => {
                                            return (
                                                <StyledTableRow key={data.id}>
                                                    <StyledTableCell component="th" scope="row"> {data.id} </StyledTableCell>
                                                    <StyledTableCell scope="row"> {data.type}</StyledTableCell>
                                                    <StyledTableCell align="right">{data.title}</StyledTableCell>
                                                    <StyledTableCell align="left">
                                                        <div style={{maxWidth:"230px"}}>
                                                            {data.description}
                                                        </div>
                                                    </StyledTableCell>
                                                    <StyledTableCell align="right">
                                                        <img style={{ height: "80px",width:"80px",objectFit:"cover" }} src={data.image || noImg} />
                                                    </StyledTableCell>
                                                    <StyledTableCell align="right">
                                                        <Button variant="contained" onClick={() => handleDelete(data.id)} className="me-2" color="error" endIcon={<BiTrash />} >Delete</Button>
                                                        <Button onClick={() => navigate(`/admin/create-event/?edit=${data.id}`)} variant="contained" color="warning" endIcon={<BiPencil />} >Update</Button>

                                                    </StyledTableCell>
                                                </StyledTableRow>
                                            )
                                        })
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
export default EventReport;