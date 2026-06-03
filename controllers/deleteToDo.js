//import module
const ToDo = require('../models/ToDo');

//define route handler
exports.deleteTodo = async(req, res)=>{

    try{

        const {id} = req.params;

        await ToDo.findByIdAndDelete(id);
        res.json({

            success: true,
            message: 'ToDo is deleted'

        })

    }
    catch(err){

        console.error;
        res.status(500)
        .json({
            success: false,
            error: err.message,
            message: 'Server Error'
        })

    }

}