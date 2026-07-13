import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken"
import productRouter from "./routes/productRouter.js"
import dns from "node:dns";
dns.setServers(["1.1.1.1","8.8.8.8"]);

const mongoURI = "mongodb+srv://thaksala:thaksala1234@cluster0.98z9y6l.mongodb.net/thaksala?appName=Cluster0"


mongoose.connect(mongoURI).then(
    ()=>{
        console.log("Connected to MongoDB Cluster")
    }
)


const app = express()


app.use(express.json())


app.use(
    (req,res,next)=>{

        const authorizationHeader = req.header("Authorization")

        if(authorizationHeader != null){

            const token = authorizationHeader.replace("Bearer ", "")
 

            jwt.verify(token, "secretKey96$2025",
                (error, content)=>{

                    if(content == null){

                        console.log("invalid token")

                        res.json({
                            message : "invalid token"
                        })

                    }else{
                        
                        req.user = content

                        next()
                    }
                }
            )
        }else{
            next()
        }

    }
)



app.use("/users",userRouter)
app.use("/products",productRouter)


app.listen(3000 , 
    ()=>{
        console.log("server is running")
    }
)