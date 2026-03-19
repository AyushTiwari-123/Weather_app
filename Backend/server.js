const express = require("express");
const cors = require("cors")
const app = express();
app.use(cors())
const PORT = 3000;
const weatherData = {
    delhi : {temp : 60, humidity : 60},
    varanasi : {temp : 50, humidity : 50},
    mumbai : {temp : 40, humidity : 30},
   
}
app.get("/weather/:city",(req,res)=>{
    const city = req.params.city.toLowerCase();
    console.log(city);
    const data = weatherData[city];
    console.log(data);
    if(!data){
        return res.status(404).json({
            message : "City not found",
        })
    }
    res.json({
        city:city,
        temperature:data.temp,
        humidity:data.humidity
    })
})
app.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`)
})