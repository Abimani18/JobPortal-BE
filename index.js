const mongoose = require("mongoose");
const app = require("./app");
const Config = require("./utils/Config");

mongoose.connect(Config.MONGODB_URL)
.then(()=>{
    console.log("Mongodb Connected Successfully...👍");  
    app.listen(Config.PORT,()=>{
        console.log(`server running on ${Config.PORT || "3333"}...🌍`)
    })
}).catch((error)=>{
    console.log(error.meessage)
})