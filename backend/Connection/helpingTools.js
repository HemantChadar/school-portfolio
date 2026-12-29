const connection = require("../Connection/connection");

const { promisify } = require("util");

const promisify_connection = promisify(connection.query).bind(connection);
const formidable = require('formidable');
 
const fs = require('fs');
const path = require('path');




const successMessage = (msg, data) => {
    let message = {};
    if (data) {
        message = {
            message: msg,
            error: false,
            data: data,
            status: 200,
        }
    } else {
        message = {
            message: msg,
            error: false,
            status: 200,
        }
    } 
    return message;
}

const errorMessage = (msg) => {
    let message = {
        message: msg,
        error: true,
        status: 500,
    }
    return message;
}



module.exports = { 
      successMessage, 
      errorMessage,
      connection,
      promisify_connection,
      formidable,
      fs,
      path
    };