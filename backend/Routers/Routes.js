const router = require("express").Router();
 const upload = require("../Connection/upload");
const { CreateToppers, getToppers, updateToppers, deleteToppers } = require("../Controllers/ToppersController");
const { CreateNews, getNews, updateNews, deleteNews } = require("../Controllers/NewsController");
const { CreateEvent, getEvent, updateEvent, deleteEvent } = require("../Controllers/EventsController");
const { CreateService, getService, updateService, deleteService } = require("../Controllers/ServiceController");
const { CreateBanner, getBanner, updateBanner, deleteBanner } = require("../Controllers/BannerController");
const { CreateGallery, getGallery, updateGallery, deleteGallery } = require("../Controllers/GalleryController");
const { CreateFaculty, getFaculty, updateFaculty, deleteFaculty } = require("../Controllers/FacultyController");
const { CreateSports, getSports, updateSports, deleteSports } = require("../Controllers/SportsController ");
const { CreateContactInfo, getContactInfo, updateContactInfo, deleteContactInfo } = require("../Controllers/ContactInfoController");
const { CreateBrandData, getBrandData, updateBrandData, deleteBrandData } = require("../Controllers/BrandDataController");
const { adminLogin } = require("../Controllers/AdminController");




// toppers api
router.post("/add-toppers", upload.single("image"), CreateToppers);
router.post("/get-toppers", getToppers);
router.post("/update-toppers", upload.single("image"), updateToppers);
router.post("/delete-toppers", deleteToppers);


// news api
router.post("/add-news", upload.single("image"), CreateNews);
router.post("/get-news", getNews);
router.post("/update-news", upload.single("image"), updateNews);
router.post("/delete-news", deleteNews);



// Event api
router.post("/add-event", upload.single("image"), CreateEvent);
router.post("/get-event", getEvent);
router.post("/update-event", upload.single("image"), updateEvent);
router.post("/delete-event", deleteEvent);

// Services api
router.post("/add-service", upload.single("image"), CreateService);
router.post("/get-service", getService);
router.post("/update-service", upload.single("image"), updateService);
router.post("/delete-service", deleteService);



// Banner api
router.post("/add-banner", upload.single("image"), CreateBanner);
router.post("/get-banner", getBanner);
router.post("/update-banner", upload.single("image"), updateBanner);
router.post("/delete-banner", deleteBanner);



// Gallery api
router.post("/add-gallery", upload.single("image"), CreateGallery);
router.post("/get-gallery", getGallery);
router.post("/update-gallery", upload.single("image"), updateGallery);
router.post("/delete-gallery", deleteGallery);


// Faculty api
router.post("/add-faculty", upload.single("image"), CreateFaculty);
router.post("/get-faculty", getFaculty);
router.post("/update-faculty", upload.single("image"), updateFaculty);
router.post("/delete-faculty", deleteFaculty);


// Sports api
router.post("/add-sports", upload.single("image"), CreateSports);
router.post("/get-sports", getSports);
router.post("/update-sports", upload.single("image"), updateSports);
router.post("/delete-sports", deleteSports);




// Contact Info api
router.post("/add-contact-info", CreateContactInfo);
router.post("/get-contact-info", getContactInfo);
router.post("/update-contact-info", updateContactInfo);
router.post("/delete-contact-info", deleteContactInfo);




// Brand Info api
router.post("/add-brand-info", upload.fields([
    { name: "ourSchoolImage", maxCount: 1 },
    { name: "ourMitionImage", maxCount: 1 },
    { name: "directorImage", maxCount: 1 },
    { name: "logo", maxCount: 1 }
]), CreateBrandData);
router.post("/get-brand-info", getBrandData);
router.post("/update-brand-info", upload.fields([
    { name: "ourSchoolImage", maxCount: 1 },
    { name: "ourMitionImage", maxCount: 1 },
    { name: "directorImage", maxCount: 1 },
    { name: "logo", maxCount: 1 }
]), updateBrandData);
router.post("/delete-brand-info", deleteBrandData);



// Admin Login api
router.post("/admin-login", adminLogin);

module.exports = router;