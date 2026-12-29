import logo from './logo.svg';
import './App.css';
import Header from './Components/Home/Header';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import HomePage from './Components/Home/HomePage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Academic from './Components/Academics/Academics';
import About from './Components/AboutUs/About';
import Gallery from './Components/Gallery/Gallery';
import DashboardHeader from './Components/Dashboard/DashboardHeader';
import CreateNews from './Components/Dashboard/News/CreateNews';
import CreateToppers from './Components/Dashboard/Toppers/CreateToppers';
import ToppersReport from './Components/Dashboard/Toppers/ToppersReport';
import 'bootstrap-icons/font/bootstrap-icons.css';
import NewsReport from './Components/Dashboard/News/NewsReport';
import CreateEvents from './Components/Dashboard/Events/CreateEvents';
import EventReport from './Components/Dashboard/Events/EventReport';
import CreateService from './Components/Dashboard/Services/CreateService';
import ServicesReport from './Components/Dashboard/Services/ServicesReport';
import CreateBanner from './Components/Dashboard/Banner/CreateBanner';
import BannerReport from './Components/Dashboard/Banner/BannerReport';
import CreateGallery from './Components/Dashboard/Gallery/CreateGallery';
import GalleryReport from './Components/Dashboard/Gallery/GalleryReport';
import CreateFaculty from './Components/Dashboard/Faculty/CreateFaculty';
import FacultyReport from './Components/Dashboard/Faculty/FacultyReport';
import CreateSports from './Components/Dashboard/Sports/CreateSports';
import SportsReport from './Components/Dashboard/Sports/SportsReport';
import CreateContactInfo from './Components/Dashboard/ContactInfo/CreateContactInfo';
import ContactInfoReport from './Components/Dashboard/ContactInfo/ContactInfoReport';
import Contact from './Components/ContactUs/Contac';
import CreateBrandInfo from './Components/Dashboard/BrandInfo/CreateBrandInfo';
import BrandInfoReport from './Components/Dashboard/BrandInfo/BrandInfoReport';
import { getBrandInfoList } from './Components/redux/action';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AdminLoginForm from './Components/Home/AdminLogin';
import axios from 'axios';

// import Academic from './Components/Academics/Academic';
// import About from './Components/AboutUs/About';
// import Gallery from './Components/Gallerys/Gallery';
// import Contact from './Components/ContactUs/Contact';
const App = () => {





  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  const { brandInfoListArray } = useSelector((state) => state.mainReducer);



  useEffect(() => {
    if (brandInfoListArray?.data?.length > 0) {
      setProducts(brandInfoListArray.data[0]);
    } else {
      dispatch(getBrandInfoList());
    }
  }, [brandInfoListArray]);
 

  const adminData = JSON.parse(
    sessionStorage.getItem("adminData")
  );


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Header brandData={products} />}>
            <Route index element={<HomePage brandData={products} />} />
            <Route path='academic' element={<Academic brandData={products} />} />
            <Route path='about' element={<About brandData={products} />} />
            <Route path='gallery' element={<Gallery />} />
            <Route path='contact' element={<Contact />} />
            <Route path='login' element={<AdminLoginForm />} />
          </Route>
          <Route path="admin/" element={<DashboardHeader brandData={products} />}>
            <Route index path='/admin/create-brand-info' element={<CreateBrandInfo />} />
            <Route path='/admin/brand-info-report' element={<BrandInfoReport />} />
            <Route path='/admin/create-news' element={<CreateNews />} />
            <Route path='/admin/create-toppers' element={<CreateToppers />} />
            <Route path='/admin/toppers-report' element={<ToppersReport />} />
            <Route path='/admin/news-report' element={<NewsReport />} />
            <Route path='/admin/create-event' element={<CreateEvents />} />
            <Route path='/admin/event-report' element={<EventReport />} />
            <Route path='/admin/create-service' element={<CreateService />} />
            <Route path='/admin/service-report' element={<ServicesReport />} />
            <Route path='/admin/create-banner' element={<CreateBanner />} />
            <Route path='/admin/banner-report' element={<BannerReport />} />

            <Route path='/admin/create-gallery' element={<CreateGallery />} />
            <Route path='/admin/gallery-report' element={<GalleryReport />} />

            <Route path='/admin/create-faculty' element={<CreateFaculty />} />
            <Route path='/admin/faculty-report' element={<FacultyReport />} />

            <Route path='/admin/create-sports' element={<CreateSports />} />
            <Route path='/admin/sports-report' element={<SportsReport />} />

            <Route path='/admin/create-contact-info' element={<CreateContactInfo />} />
            <Route path='/admin/contact-info-report' element={<ContactInfoReport />} />

          </Route>
        </Routes>


      </BrowserRouter>

    </>
  )
}

export default App;
