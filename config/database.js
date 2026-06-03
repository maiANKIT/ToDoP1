const mongoose = require('mongoose');

require('dotenv').config(); //jo bhi .env k andar hoga wo accessable j ab aur env use krne k liye sbse phle npm i dotenv download krna hoga

const dbConnect = ()=>{

    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>console.log('DB connected successful'))
    .catch((error)=>{
        console.log('issue in db connection');
        console.error(error.message);
        process.exit(1); //iska mtlb kya h?
    });

}

module.exports = dbConnect;