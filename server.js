const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const app=express()
app.use(cors(),express.json())

mongoose.connect('mongodb://localhost:27017/fine_db')
  .then(()=>console.log('✅ DB Connected'))
  .catch(err=>console.log('❌ DB Error:',err))
const Device=mongoose.model('Device',{name:String,code:String,status:{type:String,default:'Rảnh'},borrower:{type:String,default:''}})

app.get('/devices',async(req,res)=>res.json(await Device.find()))
app.post('/borrow',async(req,res)=>{await Device.findByIdAndUpdate(req.body.id,{status:'Đang mượn',borrower:'Nhân viên Demo'});res.json({message:'Mượn thành công!'})})
app.post('/return',async(req,res)=>{await Device.findByIdAndUpdate(req.body.id,{status:'Rảnh',borrower:''});res.json({message:'Đã trả thiết bị!'})})

app.listen(3000,()=>console.log('🚀 Server running on port 3000'))