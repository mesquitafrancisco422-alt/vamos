const express = require('express')
const cors = require('cors')
const multer = require('multer')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended:true }))

const uploadDir = path.join(__dirname,'uploads')
if(!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir)

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9)
    cb(null, unique + '-' + file.originalname)
  }
})
const upload = multer({ storage })

const ORDERS_FILE = path.join(__dirname,'orders.json')
function saveOrder(order){
  let arr = []
  try{ arr = JSON.parse(fs.readFileSync(ORDERS_FILE)) }catch(e){ arr = [] }
  arr.push(order)
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(arr, null, 2))
}

app.get('/api/menu', (req,res)=>{
  const menu = [
    { id:1, name:'Portuguesa', prices:{P:25.00, G:45.00, F:55.00} },
    { id:2, name:'Calabresa', prices:{P:25.00, G:45.00, F:55.00} },
    { id:3, name:'Frango Catupiry', prices:{P:25.00, G:45.00, F:55.00} },
    { id:4, name:'Muçarela', prices:{P:25.00, G:45.00, F:55.00} },
    { id:5, name:'Napolitana', prices:{P:25.00, G:45.00, F:55.00} },
    { id:6, name:'3 Queijos', prices:{P:25.00, G:45.00, F:55.00} }
  ]
  res.json(menu)
})

app.post('/api/orders', upload.single('comprovante'), (req,res)=>{
  try{
    const { name, address, phone, cart } = req.body
    const cartObj = JSON.parse(cart || '[]')
    const order = {
      id: Date.now(),
      name, address, phone,
      cart: cartObj,
      total: cartObj.reduce((s,i)=> s + Number(i.price||0), 0),
      comprovante: req.file ? `/uploads/${req.file.filename}` : null,
      createdAt: new Date().toISOString()
    }

    saveOrder(order)

    res.json({ ok:true, order })
  }catch(err){
    console.error(err)
    res.status(500).json({ ok:false, error:err.message })
  }
})

app.use('/uploads', express.static(uploadDir))

const PORT = process.env.PORT || 3333
app.listen(PORT, ()=> console.log('Backend rodando em', PORT))
