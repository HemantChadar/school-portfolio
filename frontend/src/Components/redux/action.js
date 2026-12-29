 import { type } from "@testing-library/user-event/dist/type";
import { getApiCallMethod } from "../HelpingTools/ApiMethods";
import axios from "axios";


const actionType = {
    getToppersList: "GET_TOPPERS_LIST",
    getToppersDetails: "GET_TOPPERS_DETAILS",
    getNewsList: "GET_NEWS_LIST",
    getNewsDetails: "GET_NEWS_DETAILS",
    getEventList: "GET_EVENT_LIST",
    getEventDetails: "GET_EVENT_DETAILS",
    getServiceList: "GET_SERVICE_LIST",
    getServiceDetails: "GET_SERVICE_DETAILS",
    getBannerList: "GET_BANNER_LIST",
    getBannerDetails: "GET_BANNER_DETAILS",

    getGalleryList: "GET_GALLERY_LIST",
    getGalleryDetails: "GET_GALLERY_DETAILS",


    getFacultyList: "GET_FACULTY_LIST",
    getFacultyDetails: "GET_FACULTY_DETAILS",


    getSportsList: "GET_SPORTS_LIST",
    getSportsDetails: "GET_SPORTS_DETAILS",

    getContactInfoList: "GET_CONTACT_INFO_LIST",
    getContactInfoDetails: "GET_CONTACT_INFO_DETAILS",


    getBrandInfoList: "GET_BRAND_INFO_LIST",
 
}

export const getToppersList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-toppers");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getToppersList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getToppersDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-toppers", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getToppersDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}




export const getNewsList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-news");
            console.log("result-----",result);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getNewsList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getNewsDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-news", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getNewsDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}




export const getEventList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-event");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getEventList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getEventDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-event", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getEventDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}





export const getServiceList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-service");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getServiceList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getServiceDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-service", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getServiceDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}





export const getBannerList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-banner");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getBannerList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getBannerDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-banner", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getBannerDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}



export const getGalleryList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-gallery");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getGalleryList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getGalleryDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-gallery", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getGalleryDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}






export const getFacultyList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-faculty");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getFacultyList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getFacultyDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-faculty", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getFacultyDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}





export const getSportsList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-sports");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getSportsList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getSportsDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-sports", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getSportsDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}





export const getContactInfoList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-contact-info");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getContactInfoList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}


export const getContactInfoDetails = (id) => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-contact-info", id);
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getContactInfoDetails,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}





export const getBrandInfoList = () => {
    return async dispatch => {
        try {
            const result = await getApiCallMethod("get-brand-info");
            if (result && result.error == false) {
                dispatch({
                    type: actionType.getBrandInfoList,
                    payload: result
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
}
