//local
const localdata = 'dont want to share'

//shared
const name = 'venu'
const age = 24
function sayHi(data) {
   console.log(data, 'this is for function')
}

module.exports = { name , age, sayHi } //similar to export default