const { successMessage, errorMessage } = require("../Connection/helpingTools");
const { CreateService, getServiceById, getService, updateService, deleteService } = require("../Modals/ServiceModal");

exports.CreateService = async (req, res) => {
    let message = {};
    const image = req?.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req?.file?.filename}` : null;

    const data = {
        title: req.body?.title,
        description: req.body?.description,
        image: image,
    }
    try {
        const result = await CreateService(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.getService = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getServiceById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }

        } else {
            const result = await getService();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateService = async (req, res) => {
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;
    const data = {
        title: req.body?.title,
        description: req.body?.description,
        image: image,
        id: req.body?.id,
    }
    try {
        const result = await updateService(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data Updated Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteService = async (req, res) => {
    try {
        const result = await deleteService(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data deleted Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}