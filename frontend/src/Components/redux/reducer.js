

const initState = {
    toppersListArray: [],
    toppersDetailsArray: [],

    newsListArray: [],
    newsDetailsArray: [],

    eventListArray: [],
    eventDetailsArray: [],

    serviceListArray: [],
    serviceDetailsArray: [],

    bannerListArray: [],
    bannerDetailsArray: [],

    galleryListArray: [],
    galleryDetailsArray: [],


    facultyListArray: [],
    facultyDetailsArray: [],

    sportsListArray: [],
    sportsDetailsArray: [],

    contactInfoListArray: [],
    contactInfoDetailsArray: [],


    brandInfoListArray: [],
    brandInfoDetailsArray: []


}

export const mainReducer = (state = initState, action) => {
    switch (action.type) {
        case "GET_TOPPERS_LIST":
            return { ...state, toppersListArray: action.payload }
        case "GET_TOPPERS_DETAILS":
            return { ...state, toppersDetailsArray: action.payload }
        case "GET_NEWS_LIST":
            return { ...state, newsListArray: action.payload }
        case "GET_NEWS_DETAILS":
            return { ...state, newsDetailsArray: action.payload }
        case "GET_EVENT_LIST":
            return { ...state, eventListArray: action.payload }
        case "GET_EVENT_DETAILS":
            return { ...state, eventDetailsArray: action.payload }
        case "GET_SERVICE_LIST":
            return { ...state, serviceListArray: action.payload }
        case "GET_SERVICE_DETAILS":
            return { ...state, serviceDetailsArray: action.payload }
        case "GET_BANNER_LIST":
            return { ...state, bannerListArray: action.payload }
        case "GET_BANNER_DETAILS":
            return { ...state, bannerDetailsArray: action.payload }
        case "GET_GALLERY_LIST":
            return { ...state, galleryListArray: action.payload }
        case "GET_GALLERY_DETAILS":
            return { ...state, galleryDetailsArray: action.payload }
        case "GET_FACULTY_LIST":
            return { ...state, facultyListArray: action.payload }
        case "GET_FACULTY_DETAILS":
            return { ...state, facultyDetailsArray: action.payload }
        case "GET_SPORTS_LIST":
            return { ...state, sportsListArray: action.payload }
        case "GET_SPORTS_DETAILS":
            return { ...state, sportsDetailsArray: action.payload }
        case "GET_CONTACT_INFO_LIST":
            return { ...state, contactInfoListArray: action.payload }
        case "GET_CONTACT_INFO_DETAILS":
            return { ...state, contactInfoDetailsArray: action.payload }
        case "GET_BRAND_INFO_LIST":
            return { ...state, brandInfoListArray: action.payload }
        case "GET_BRAND_INFO_DETAILS":
            return { ...state, brandInfoDetailsArray: action.payload }
        default: return state ;
    }
}
 