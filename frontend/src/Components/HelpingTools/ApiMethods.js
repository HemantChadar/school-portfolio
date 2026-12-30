


import axios from "axios";



const baseUrl = "https://school-portfolio-o6si.onrender.com/api/";

const headers = {
    "Content-Type": "multipart/form-data"
}


async function apiCallMethod(url, inputData) {
    const response = await axios.post(baseUrl + "" + url, inputData).then((r) => r.data).catch((e) => {
        console.log(e)
    })
    return response;
}

async function getApiCallMethod(url, inputData) {
    const response = await axios.post(baseUrl + "" + url, inputData).then((r) => r.data).catch((e) => {
        console.log(e)
    })
    return response;
}


export { apiCallMethod, getApiCallMethod };