const { successMessage, errorMessage } = require("../Connection/helpingTools");
const { CreateToppers, getToppersById, getToppers, updateToppers, deleteToppers } = require("../Modals/ToppersModal");

exports.CreateToppers = async (req, res) => {
    const image = req?.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req?.file?.filename}` : null;
    const data = {
        name: req.body?.name,
        class: req.body?.class,
        marks: req.body?.marks,
        image: image,
    }
    try {
        const result = await CreateToppers(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.getToppers = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getToppersById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }

        } else {
            const result = await getToppers();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateToppers = async (req, res) => {
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;

    const data = {
        name: req.body?.name,
        class: req.body?.class,
        marks: req.body?.marks,
        image: image,
        id: req.body?.id,

    }
    try {

        const result = await updateToppers(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data Updated Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteToppers = async (req, res) => {
    try {
        const result = await deleteToppers(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data deleted Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}