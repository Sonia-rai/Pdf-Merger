import express from 'express'
import {join,dirname} from 'path'

import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express()
import multer from 'multer'
import {mergePdfs} from './merge.js'
const upload = multer({dest: 'uploads/'})
app.use('/static',express.static('public'))
const port = 3000

app.get('/', (req, res) => {
  res.sendFile(join(__dirname,"templates/index.html"))
})

app.post('/', (req, res) => {
  res.sendFile(join(__dirname,"templates/index.html"))
})

app.post('/merge', upload.array('pdfs', 2), async (req, res, next)=> {
  // console.log(req.files)
  let d = await mergePdfs(join(__dirname,req.files[0].path),join(__dirname,req.files[1].path))
  res.redirect(`http://localhost:3000/static/${d}.pdf`)
  // res.send({data: req.files})
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})