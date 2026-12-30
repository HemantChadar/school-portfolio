const { errorMessage, successMessage } = require("../Connection/helpingTools");
const { CreateBrandData, getBrandDataById, getBrandData, updateBrandData, deleteBrandData } = require("../Modals/BrandDataModal");


exports.CreateBrandData = async (req, res) => {

    try {

        const ourSchoolImage =
            req.files?.ourSchoolImage?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.ourSchoolImage[0].filename}`
                : null;

        const ourMitionImage =
            req.files?.ourMitionImage?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.ourMitionImage[0].filename}`
                : null;

        const directorImage =
            req.files?.directorImage?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.directorImage[0].filename}`
                : null;

        const logo =
            req.files?.logo?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.logo[0].filename}`
                : null;

        const data = {
            brandName: req.body?.brandName,
            ourSchoolDescription: req.body?.ourSchoolDescription,
            ourSchoolImage: ourSchoolImage,
            aboutUs: req.body?.aboutUs,
            aboutUsDescription: req.body?.aboutUsDescription,
            ourMitionDescription: req.body?.ourMitionDescription,
            ourMitionImage: ourMitionImage,
            director: req.body?.director,
            directorQualification: req.body?.directorQualification,
            directorDescription: req.body?.directorDescription,
            directorImage: directorImage,
            academictitle: req.body?.academictitle,
            academicDiscription: req.body?.academicDiscription,
            logo: logo
        };

        const result = await CreateBrandData(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
};




exports.getBrandData = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getBrandDataById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }

        } else {
            const result = await getBrandData();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateBrandData = async (req, res) => {
    try {

        const oldData = await getBrandDataById(req.body.id);

        const ourSchoolImage =
            req.files?.ourSchoolImage?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.ourSchoolImage[0].filename}`
                : oldData?.ourSchoolImage;

        const ourMitionImage =
            req.files?.ourMitionImage?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.ourMitionImage[0].filename}`
                : oldData?.ourMitionImage;

        const directorImage =
            req.files?.directorImage?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.directorImage[0].filename}`
                : oldData?.directorImage;

        const logo =
            req.files?.logo?.[0]
                ? `https://school-portfolio-o6si.onrender.com/uploads/${req.files.logo[0].filename}`
                : oldData?.logo;

        const data = {
            brandName: req.body?.brandName,
            ourSchoolDescription: req.body?.ourSchoolDescription,
            ourSchoolImage,
            aboutUs: req.body?.aboutUs,
            aboutUsDescription: req.body?.aboutUsDescription,
            ourMitionDescription: req.body?.ourMitionDescription,
            ourMitionImage,
            director: req.body?.director,
            directorQualification: req.body?.directorQualification,
            directorDescription: req.body?.directorDescription,
            directorImage,
            academictitle: req.body?.academictitle,
            academicDiscription: req.body?.academicDiscription,
            logo,
            id: req.body?.id
        };

        const result = await updateBrandData(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("Data Updated Successfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
};




exports.deleteBrandData = async (req, res) => {
    try {
        const result = await deleteBrandData(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("Data deleted Successfully!"))
        }

    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}