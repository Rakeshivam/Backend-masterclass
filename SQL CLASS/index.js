const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');

// Create the connection to database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password : 'Rakesh@123'
});

let q = "SHOW TABLES";

try {
  connection.query(q,(err, result) => {
  if (err) throw err;
  console.log(result);
  console.log(result.length);
  

});

} catch (err) {
  console.log(err);
  
}

connection.end();



let getRandomUser = () => {
  return {
    id: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    password: faker.internet.password(),
  };
}

// console.log(getRandomUser());


