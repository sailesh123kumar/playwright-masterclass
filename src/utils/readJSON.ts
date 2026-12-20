import fs from 'fs'

const data = fs.readFileSync('src/data/users.json', 'utf-8');
const users = JSON.parse(data); 
console.log(users);