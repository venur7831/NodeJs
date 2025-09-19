//FILE SYSTEM

//Synchronous way
const { error } = require('console')
const file  = require('fs')
console.log(file.readFileSync('./testing.txt', 'utf-8'))
file.writeFileSync('./testing2.txt', 'this is sync way')

//Asynchronous way --> requires callback
console.log('start')
file.readFile('./testing.txt', 'utf-8', (error, data) => {
    if(error) {
        console.log(error)
        return
    }
    const result_1 = data
    file.readFile('./testing2.txt', 'utf8', (error, data) => {
        if(error) {
            console.log(error)
            return
        }
        const result_2 = data
       file.writeFile('./final-file.txt', `${result_1} -${result_2}`, (error, result) => {
        if(error) {
            return
        }
        console.log(result)
        console.log('middle task')
       })
    })
})
console.log('done with task')

//this above asynchronous way leads to callback hell if multiple fucntions are there
//alternative is promises and then async await 
//async await  --> best approach


// HTTP
const http = require('http')
const server = http.createServer((req, res) => {
 if(req.url === '/') {
    res.end('Crack an interview')
 } else if(req.url === '/about') {
    res.end('succes moms')
 } else {
    res.end('Go back bitch')
 }
})
server.listen(5000) // lsitens to 5000 port