const {Router}=require("express")
const {register,login}=require("../controller/users.ctr")
const UsersRouter=Router()



UsersRouter.get("/register",register)
UsersRouter.get("/login",login)

module.exports = UsersRouter