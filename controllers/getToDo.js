//import model
const ToDo = require('../models/ToDo');

//define route handler
exports.getTodo = async(req, res)=>{

    try{

        //fetch all todo items from database
        const todos = await ToDo.find({});

        //response
        res.status(200)
        .json({
            success: true,
            data: todos,
            message: 'Entire ToDo data is fetched'
        })

    }
    catch(err){

        console.error(err);
        res.status(500)
        .json({
            success: false,
            error: err.message,
            message: 'server error'
        })

    }

}

exports.getTodoById = async(req, res)=>{

    try{

        //extract todo items basis on item
        const id = req.params.id;
        const todo = await ToDo.findById({_id: id});

        //data for given is not found
        if(!todo){
            return res.status(404)
            .json({
                success: false,
                message:'No Data Found with Given Id'
            })
        }

        //happy case: given data is found
        res.status(200)
        .json({
            success: true,
            data: todo,
            message: `ToDo ${id} data successfully fetched`
        })

    }
    catch(err){

        console.log(err);
        res.status(500)
        .json({
            success: false,
            error: err.message,
            message: 'server error'
        });

    }

}