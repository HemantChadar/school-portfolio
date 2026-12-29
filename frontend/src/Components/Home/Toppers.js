import { Details } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { Button } from 'primereact/button';
import { Carousel } from 'primereact/carousel';
import { Tag } from 'primereact/tag';
import { Card } from "react-bootstrap";
import image1 from "../Images/image1.jpg"
import { useDispatch, useSelector } from "react-redux";
import { getToppersList } from "../redux/action";
import userimg from "../Images/user-image.png"


const Toppers = () => {
    const [products, setProducts] = useState([]);
    const dispatch = useDispatch();
    const { toppersDetailsArray, toppersListArray } = useSelector((state) => state.mainReducer);

    useEffect(() => {
        if (toppersListArray?.data?.length) {
            setProducts(toppersListArray.data);
        } else {
            dispatch(getToppersList());
        }
    }, [dispatch, toppersListArray]);
 

    

    // useEffect(() => {
    //     ProductService.getProductsSmall().then((data) => setProducts(data.slice(0, 9)));
    // }, []);

    const responsiveOptions = [
        {
            breakpoint: '1400px',
            numVisible: 4,
            numScroll: 1
        },
        {
            breakpoint: '1199px',
            numVisible: 3,
            numScroll: 1
        },
        {
            breakpoint: '767px',
            numVisible: 2,
            numScroll: 1
        },
        {
            breakpoint: '575px',
            numVisible: 1,
            numScroll: 1
        }
    ];

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };


    const productTemplate = (product) => {
        return (
            <Card

                className="border-1 surface-border border-round m-2 text-center pt-3 pb-4 toppers-card">
                <div className="mb-3 mt-2">
                    <img
                        style={{ cursor: "pointer", transition: "transform 0.3s" }}
                        onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                        onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                        src={product.image || userimg} alt={product.name} className=" shadow-2 toppers-slider-img img-cover" />
                </div>
                <div>
                    <h4 className="mb-1">{product.name}</h4>
                    <h6 className="mt-0">Class : {product.class}</h6>
                    <h6 className="mt-0 ">marks : {product.marks}</h6>


                </div>
            </Card>
        );
    };

    return (
        <>
            {/* <div className="card"> */}
            <Carousel value={products} numScroll={1} numVisible={4} responsiveOptions={responsiveOptions}
                itemTemplate={productTemplate} />
            {/* </div> */}

        </>
    )
}
export default Toppers;