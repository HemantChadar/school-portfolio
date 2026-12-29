 const { promisify_connection } = require('../Connection/helpingTools');
 const { formidable } = require('../Connection/helpingTools');
 const { fs } = require('../Connection/helpingTools');
 const { path } = require('../Connection/helpingTools'); 




exports.CreateContactInfo = async (data) => {

    await promisify_connection(`
        CREATE TABLE IF NOT EXISTS contact_info (
            id INT PRIMARY KEY,
            address VARCHAR(255) NOT NULL,
            city VARCHAR(100) NOT NULL,
            state VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL,
            phone VARCHAR(20) NULL,
            mobile VARCHAR(20) NULL,
            whatsapp VARCHAR(20) NULL,
            instagram VARCHAR(255) NULL,
            facebook VARCHAR(255) NULL,
            website VARCHAR(255) NULL
        )
    `);

    const query = `
        INSERT INTO contact_info
        (
            id,
            address,
            city,
            state,
            email,
            phone,
            mobile,
            whatsapp,
            instagram,
            facebook,
            website
        )
        VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

        ON DUPLICATE KEY UPDATE
            address = COALESCE(VALUES(address), address),
            city = COALESCE(VALUES(city), city),
            state = COALESCE(VALUES(state), state),
            email = COALESCE(VALUES(email), email),
            phone = COALESCE(VALUES(phone), phone),
            mobile = COALESCE(VALUES(mobile), mobile),
            whatsapp = COALESCE(VALUES(whatsapp), whatsapp),
            instagram = COALESCE(VALUES(instagram), instagram),
            facebook = COALESCE(VALUES(facebook), facebook),
            website = COALESCE(VALUES(website), website)
    `;

    const values = [
        data?.address ?? null,
        data?.city ?? null,
        data?.state ?? null,
        data?.email ?? null,
        data?.phone ?? null,
        data?.mobile ?? null,
        data?.whatsapp ?? null,
        data?.instagram ?? null,
        data?.facebook ?? null,
        data?.website ?? null
    ];

    return await promisify_connection(query, values);
};


exports.getContactInfo = async () => {

    const query = `select * from contact_info`;
    return await promisify_connection(query);
}

exports.getContactInfoById = async (id) => {
    const query = `select * from contact_info where id=?`
    const obj = await promisify_connection(query, id);
    return obj[0];
}




exports.updateContactInfo = async (data) => {
    const query = `
    UPDATE contact_info
    SET
        address = ?,
        city = ?,
        state = ?,
        email = ?,
        phone = ?,
        mobile = ?,
        whatsapp = ?,
        instagram = ?,
        facebook = ?,
        website = ?
    WHERE id = ?
`;

    const values = [
        data?.address,
        data?.city,
        data?.state,
        data?.email,
        data?.phone,
        data?.mobile,
        data?.whatsapp,
        data?.instagram,
        data?.facebook,
        data?.website,
        data?.id

    ];
    return await promisify_connection(query, values);
}



exports.deleteContactInfo = async (id) => {
    const query = ` DELETE from contact_info WHERE id = ?`;
    return await promisify_connection(query, id);
}