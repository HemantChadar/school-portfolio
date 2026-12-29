import react, { useEffect, useState } from "react"
import { Col, Container, Row } from "react-bootstrap";
import { Image } from 'primereact/image';
import 'primereact/resources/primereact.css';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getGalleryList } from "../redux/action";


const GalleryCard = () => {

    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { galleryListArray } = useSelector((state) => state.mainReducer);
    const [title, setTitle] = useState();
    useEffect(() => {
        if (galleryListArray?.data?.length) {
            setProducts(galleryListArray.data);
        } else {
            dispatch(getGalleryList());
        }
    }, [dispatch, galleryListArray]);
 


    return (
        <>

            {
                products.length > 3 ?
                    Array.isArray(products) && products.slice(0, 3).map((data) => {
                        return (
                            <Col key={data.id} xs={12} md={6} lg={4} className="mt-3 text-center">
                                <Image src={data.image} alt="Image" imageStyle={{ height: "300px", width: "100%", objectFit: "cover" }} imageClassName="hover-shadow" width="100%" preview />
                            </Col>
                        )
                    })
                    : <></>
            }


        </>
    )
}
export default GalleryCard;