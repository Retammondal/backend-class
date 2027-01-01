// ----------------------------------------------------------------------------------------------------
// src/controller/user.controller.js - User Controller (Request Handling & Business Logic)
// ----------------------------------------------------------------------------------------------------
// In MVC, Controllers receive `(req, res)` from Routes, validate inputs, interact with the Model
// (database), and send back structured JSON responses.

function getUsers(req, res) {
    res.status(200).json({
        success: true,
        message: "Fetched all users"
    });
}

function getUser(req, res) {
    res.status(200).json({
        id: req.params.id,
        data: {
            name: "retam",
            email: "retammondal2020",
            age: 16
        }
    });
}

function createUser(req, res) {
    const {name,email,age} = req.body;
    if (!name.trim()){
        return res.status(400).json({
            success : false,
            message : "Name is Required"
        })
    }
    if (!name.trim().length > 2){
        return res.status(400).json({
            success : false,
            message : "Name at least 3 character long"
        })
    }
    if (!email.trim()){
        return res.status(400).json({
            success : false,
            message : "Email is Required"
        })
    }
    if (!name.trim().includes["@"]){
        return res.status(400).json({
            success : false,
            message : "Invalid Email."
        })
    }
    // This all validation we will handle by zod -- otherwise it will be too long






    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: req.body
    });
}

function updateUser(req, res) {
    const { id } = req.params;
    res.status(200).json({
        success: true,
        message: `Updated user with id: ${id}`,
        data: req.body
    });
}

function deleteUser(req, res) {
    const { id } = req.params;
    res.status(200).json({
        success: true,
        message: `Deleted user with id: ${id}`
    });
}

// Named Exports -> Re-exported as a single `UserController` object in `src/controller/index.js`
export { getUser, getUsers, createUser, updateUser, deleteUser };
