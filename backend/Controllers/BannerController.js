const { successMessage, errorMessage } = require("../Connection/helpingTools");
const { CreateBanner, getBannerById, getBanner, updateBanner, deleteBanner } = require("../Modals/BannerModal");

exports.CreateBanner = async (req, res) => {
    const image = req?.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req?.file?.filename}` : null;
    const data = {
        image: image,
    }
    try {
        const result = await CreateBanner(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.getBanner = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getBannerById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }
        } else {
            const result = await getBanner();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }

        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))

    }
}



exports.updateBanner = async (req, res) => {
    let message = {}
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;

    const data = {
        image: image,
        id: req.body?.id,
    }
    try {
        const result = await updateBanner(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data Updated Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteBanner = async (req, res) => {
    try {
       const result =  await deleteBanner(req.body.id);
       if (result.affectedRows) {
            res.status(200).json(successMessage("Data deleted Successfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}