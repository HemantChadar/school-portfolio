const { promisify_connection } = require("../Connection/helpingTools");

  

exports.adminLogin = async (data) => {
    const query = `
        SELECT *
        FROM admin
        WHERE userId = ? AND password = ?
    `;

    return await promisify_connection(query, [
        data.userId,
        data.password
    ]);


}




