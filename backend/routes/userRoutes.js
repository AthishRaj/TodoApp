const express = require('express')
const bcrypt = require('bcrypt')
const User = require('../model/User')

const router = express.Router()

router.post('/register', async (req,res) => {
  const hashed = await bcrypt.hash(req.body.password,10)
  req.body.password = hashed
  console.log(req.body.password)
  try {
    const user = await User.create(req.body)
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({message:error.message})
  }

})

router.post(`/login`, async (req,res) => {
  try {
    const {email,password} = req.body
    const user = await User.findOne({email: email})
      if(user){
        if(await bcrypt.compare(password,user.password)){
          res.json("success")
        }else{
          res.json("Incorrect Password")
        }
      }else{
        res.json("Cant find user")
      }
    } catch (error) {
    res.status(500).json({message:error.message})
  }
})

module.exports = router