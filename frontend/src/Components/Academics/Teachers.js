import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import image1 from "../Images/image1.jpg"
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import { getFacultyList } from "../redux/action";
import { useDispatch, useSelector } from "react-redux";
const Teachers = () => {



    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { facultyListArray } = useSelector((state) => state.mainReducer);
    const [fulldescription, setFulldescription] = useState();
    const [title, setTitle] = useState();
    useEffect(() => {
        if (facultyListArray?.data?.length) {
            setProducts(facultyListArray.data);
        } else {
            dispatch(getFacultyList());
        }
    }, [dispatch, facultyListArray]);


  
 


    const [teachers, setTeachers] = useState(
        [
            {
                name: "Vinod Gupta",
                discription: "Lorem ipsum dolor sit amet consectetur adipisicinFcls",
                designation: "Math Teacher",
                img: image1
            },
            {
                name: "Aashish Verma",
                discription: "Lorem ipsum dolor sit amet consectetur adipisicinFcls",
                designation: "Science Teacher",
                img: image1
            },
            {
                name: "Anjli Awasthee",
                discription: "Lorem ipsum dolor sit amet consectetur adipisicinFcls",
                designation: "English Teacher",
                img: image1
            },
        ]
    )

    return (
        <>
            <Container>
                <Row>
                    {
                        products && Array.isArray(products) && products.map((data,index) => {
                            return (
                                <Col key={index} xs={12} md={6} lg={4} className="mt-3">
                                    <div className="teachers-card">
                                        <button className="mail">
                                            <SchoolIcon />
                                        </button>
                                        <div className="profile-pic">
                                            <img src={data.image} />
                                        </div>
                                        <div className="bottom">
                                            <div className="content">
                                                <span className="name">{data.name}</span>
                                                <span className="about-me">{data.designation} </span>
                                            </div>
                                            <div className="bottom-bottom">
                                                {data.designation}
                                                <LocalLibraryIcon />
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            )
                        })
                    }

                </Row>
            </Container>

        </>
    )
}
export default Teachers;