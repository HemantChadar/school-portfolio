 const { promisify_connection } = require('../Connection/helpingTools');
 const { formidable } = require('../Connection/helpingTools');
 const { fs } = require('../Connection/helpingTools');
 const { path } = require('../Connection/helpingTools');

 

exports.CreateBanner = async (data) => {

    await promisify_connection(`
    CREATE TABLE IF NOT EXISTS banner (
        id INT AUTO_INCREMENT PRIMARY KEY,
        image TEXT NULL
    )
`);


    const query = ` INSERT INTO banner (image) VALUES (?)`;
    const values = [
        data.image
    ];
    return await promisify_connection(query, values);
}


exports.getBanner = async () => {

    const query = `select * from banner`;
    return await promisify_connection(query);
}

exports.getBannerById = async (id) => {
    const query = `select * from banner where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateBanner = async (data) => {
    const query = ` UPDATE banner SET image = ? WHERE id = ?`;
    const values = [
        data.image,
        data.id, 
    ];
    return await promisify_connection(query, values);
}



exports.deleteBanner = async (id) => {
    const query = ` DELETE from banner WHERE id = ?`;
    return await promisify_connection(query, id);
}