import fs from 'fs';

const data = fs.readFileSync('src/data/users.json', 'utf-8')
console.log(data)
console.log(typeof data)

const jsonData = JSON.parse(data)

console.log(jsonData)
console.log(jsonData[0])
console.log(jsonData[0].role)
