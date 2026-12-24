const express=require('express');
const app=express();
app.get('/',(_,res)=>res.json({message:'ShopOps API is running'}));
app.listen(3000,'0.0.0.0',()=>console.log('API running on port 3000'));
