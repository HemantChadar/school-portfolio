const { successMessage, errorMessage } = require("../Connection/helpingTools");
const { CreateGallery, getGalleryById, getGallery, updateGallery, deleteGallery } = require("../Modals/GalleryModal");

exports.CreateGallery = async (req, res) => {
    const image = req?.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req?.file?.filename}` : null;
    const data = {
        image: image,
    }
    try {
        const result = await CreateGallery(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.getGallery = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getGalleryById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }
        } else {
            const result = await getGallery();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }

        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateGallery = async (req, res) => {
    let message = {}
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;

    const data = {
        image: image,
        id: req.body?.id,

    }
    try {
        const result = await updateGallery(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data Updated Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteGallery = async (req, res) => {
    let message = {}
    try {
        const result = await deleteGallery(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data deleted Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}