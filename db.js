var mysql=require('mysql2');
var util=require('util');

var conn=mysql.createConnection({
    host:'but7biotv3ndvgkzgdrh-mysql.services.clever-cloud.com',
    user:'uiizyh0zxgvsntiw',
    password:'moZDkMGZXgLD7DVf4eyW',
    database:'but7biotv3ndvgkzgdrh',
    
});

var exe=util.promisify(conn.query).bind(conn);

module.exports=exe;
