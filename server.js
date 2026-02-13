import http from 'node:http'
import path from 'node:path'
import fs from 'node:fs/promises'
import { getContentType } from './util/getContentType.js'

const __dirname=import.meta.dirname

const PORT=8000
const server=http.createServer(async (req,res)=>{
    if (req.url === '/favicon.ico') {
    res.writeHead(204)
    res.end()
    return
}
    const publicDir= path.join(__dirname,'public')
    const pathToResource =path.join(publicDir,
        req.url === '/'? 'index.html': req.url
    )

    const content=await fs.readFile(pathToResource)

    const ext = path.extname(pathToResource)

    const contentType=getContentType(ext)
    res.statusCode=200
    res.setHeader('Content-Type', contentType)
    res.end(content)
})

server.listen(PORT,()=>console.log(`server is running on ${PORT}`))