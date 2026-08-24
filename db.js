var mysql=require('mysql2');
var util=require('util');

var conn=mysql.createConnection({
    host:'b307i5nyauxifdbhligl-mysql.services.clever-cloud.com',
    user:'umccvxhpcasflzka',
    password:'6XW1uQkeIBm5mKheZnJN',
    database:'b307i5nyauxifdbhligl',   
});

var exe=util.promisify(conn.query).bind(conn);

module.exports=exe;
