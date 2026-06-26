import express from 'express';
import path from 'path';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

import events from '../events.json' with {type: 'json'}

const app = express()
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.static(path.join(__dirname, "../")))


app.get("/*path", (req,res)=>{
  res.sendFile(path.join(__dirname, "../index.html"))
})





app.listen(3000, () => {
  console.log('Server is listening on port 3000')
})
