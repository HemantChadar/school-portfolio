const { errorMessage, successMessage } = require("../Connection/helpingTools");
const { CreateNews, getNewsById, getNews, updateNews, deleteNews } = require("../Modals/NewsModal");

exports.CreateNews = async (req, res) => {
    const image = req?.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req?.file?.filename}` : null;

    const data = {
        type: req.body?.type,
        title: req.body?.title,
        description: req.body?.description,
        image: image,
    }
    try {
        const result = await CreateNews(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data add Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.getNews = async (req, res) => {
    try {
        if (req?.body?.id) {
            const result = await getNewsById(req.body.id);
            if (result) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(500).json(errorMessage("id is invalid")) }
        } else {
            const result = await getNews();
            if (result?.length && result?.length > 0) { res.status(200).json(successMessage("data get Succesfully!", result)) }
            else { res.status(200).json(errorMessage("data is not availble")) }
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}



exports.updateNews = async (req, res) => { 
    const image = req.file ? `https://school-portfolio-o6si.onrender.com/uploads/${req.file.filename}` : null;
    const data = {
        type: req.body?.type,
        title: req.body?.title,
        description: req.body?.description,
        image: image,
        id: req.body?.id,
    }
    try {
        const result = await updateNews(data);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data Updated Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}




exports.deleteNews = async (req, res) => {
    try {
       const result =  await deleteNews(req.body.id);
        if (result.affectedRows) {
            res.status(200).json(successMessage("data deleted Succesfully!"))
        }
    } catch (error) {
        res.status(500).json(errorMessage(error.sqlMessage))
    }
}