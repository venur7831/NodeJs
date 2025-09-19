//Built In Modules

//OS, PATH, HTTP, FILE

//OS

//these are the examples of os methods
// const os = require('os')
// console.log(os.release())
// console.log(os.uptime(), 'this is uptime of system')
// console.log(os.type())
// console.log(os.userInfo())
// console.log(os.freemem()) // free system memory
// console.log(os.totalmem()) // total available memory


//PATH

const path = require('path')
console.log(path.sep)  //Different operating systems use different path separators (/ on Linux/macOS, \ on Windows).
const data = path.join('content', 'xyz', 'testing.txt') //Joins path segments using the correct separator
console.log(data) // content/xyz/testing.txt
const absolute = path.resolve('content', 'xyz', 'testing.txt')
console.log(absolute) // Users/venur/Documents/Venu Learning/NodeJs/content/xyz/testing.txt