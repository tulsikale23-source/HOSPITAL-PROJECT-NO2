var mysql=require('mysql2');
var util=require('util');

var conn=mysql.createConnection({
    host:'btyrt3zga7wqovieoad8-mysql.services.clever-cloud.com-mysql.services.clever-cloud.com',
    user:'uscyr11knb8n0vpo',
    password:'kvjkeqeAOjEDVJWHsVIW',
    database:'btyrt3zga7wqovieoad8',   
});

var exe=util.promisify(conn.query).bind(conn);

module.exports=exe;
