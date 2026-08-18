var express=require('express');
var router=express.Router();
var session=require('express-session');
var path = require('path');
var fileUpload = require('express-fileupload');
var exe1=require('../db.js');

router.use(express.urlencoded({extended:true}));
var fileUpload = require('express-fileupload');
router.use(fileUpload());
router.use(session({
    secret: 'hospital_secret',
    resave: false,
    saveUninitialized: true
}));

function login_check(req,res,next){
    if(req.session.aid){
        next();
        // res.redirect('/admin/login');
    }else{
        res.redirect('/admin/login');
    }
}
router.get('/',(req,res)=>{
    res.render('admin/login.ejs')
})
router.get('/login',(req,res)=>{
    res.render('admin/login.ejs')
})
router.post('/login_save',async(req,res)=>{
    var {email,password}=req.body;
    var sql='select * from admin_login where email=? and password=?';
    var data=await exe1(sql,[email,password]);
    if(data){
        req.session.aid=data[0].aid;
        res.redirect('/admin/dashboard');
    // res.send(data);
    }else{
        res.redirect('/admin/login');
    }

})
router.get('/logout',(req,res)=>{
    req.session.destroy();
    res.redirect('/admin/login');
})
router.get('/dashboard',(req,res)=>{
    // res.send(req.session);
    // res.send('Welcome Admin Panal');
    res.render('admin/dashboard.ejs')
})

router.get('/appointments',async(req,res)=>{
   var sql='select * from appointment';
   var appointment=await exe1(sql);
   res.render('admin/appointments.ejs',{appointment:appointment});
});
router.post('/appointment_save',async(req,res)=>{
var {patientName,patientPhone,patientEmail,departmentId,doctorId,date,time,reason}=req.body;
var sql="insert into appointment(patientName,patientPhone,patientEmail,departmentId,doctorId,date,time,reason,status) values(?,?,?,?,?,?,?,?,?)";
var data=await exe1(sql,[patientName,patientPhone,patientEmail,departmentId,doctorId,date,time,reason,'Pending']);
// res.send("done");
res.redirect('/admin/appointments');
});
router.get('/appointment_delete/:id',async(req,res)=>{
var id=req.params.id;
var sql="delete from appointment where aid=?";
var data=await exe1(sql,[id]);
res.redirect('/admin/appointments');
});

router.get('/appointments_edit/:id',async(req,res)=>{
var id=req.params.id;
var sql="select * from appointment where aid=?";
var data=await exe1(sql,[id]);
res.render('admin/appointments_edit.ejs',{data:data[0]});
});
router.post('/appointment_update',async(req,res)=>{
var {id,patientName,patientPhone,patientEmail,departmentId,doctorId,date,time,reason,status}=req.body;
var sql="update appointment set patientName=?,patientPhone=?,patientEmail=?,departmentId=?,doctorId=?,date=?,time=?,reason=?,status=? where aid=?";
var data=await exe1(sql,
[patientName,patientPhone,patientEmail,departmentId,doctorId,date,time,reason,status,id]);
res.redirect('/admin/appointments');
});

router.get('/login',(req,res)=>{
    // res.send('Welcome Admin Panal');
    res.render('admin/login.ejs')
})


router.get('/patients',async(req,res)=>{
var sql='select * from patient';
var patient=await exe1(sql);
res.render('admin/patients.ejs',{patient:patient});
});

router.post('/patient_save',async(req,res)=>{
var {name,email,phone,age,gender,bloodGroup,address}=req.body;
var sql="insert into patient(name,email,phone,age,gender,bloodGroup,address,status) values(?,?,?,?,?,?,?,?)";
var data=await exe1(sql,
[name,email,phone,age,gender,bloodGroup,address,'Active']);
// res.send("done");
res.redirect('/admin/patients');
});
router.get('/patient_delete/:id',async(req,res)=>{
var id=req.params.id;
var sql="delete from patient where pid=?";
var data=await exe1(sql,[id]);
res.redirect('/admin/patients');
});
router.get('/patients_edit/:id',async(req,res)=>{
var id=req.params.id;
var sql="select * from patient where pid=?";
var data=await exe1(sql,[id]);
res.render('admin/patients_edit.ejs',{data:data[0]});
});
router.post('/patient_update',async(req,res)=>{
var {id,name,email,phone,age,gender,bloodGroup,address,status}=req.body;
var sql="update patient set name=?,email=?,phone=?,age=?,gender=?,bloodGroup=?,address=?,status=? where pid=?";
var data=await exe1(sql,[name,email,phone,age,gender,bloodGroup,address,status,id]);
res.redirect('/admin/patients');
});

router.get('/reports',(req,res)=>{
    // res.send('Welcome Admin Panal');
    res.render('admin/reports.ejs')
})

router.get('/settings',(req,res)=>{
    // res.send('Welcome Admin Panal');
    res.render('admin/settings.ejs')
})

router.get('/departments',async(req,res)=>{
   var sql='select * from department';
   var data=await exe1(sql);
   res.render('admin/departments.ejs',{data:data})
})
router.post('/department_save',async(req,res)=>{
   //res.send(req.body);
   var {name,icon,image,beds,description}=req.body;
   var sql='insert into department(name,icon,image,beds,description)values(?,?,?,?,?)';
   var data=await exe1(sql,[name,icon,image,beds,description]);
   //res.send('done');
    res.redirect('/admin/departments');
})

router.get('/department_delete/:id',(req,res)=>{
   res.send('delete')
})

router.get('/department_edit/:id',async(req,res)=>{
  // res.send('edit')
   var id=req.params.id;
   var sql='select * from department where did=?';
   var data=await exe1(sql,[id]);
   res.render('admin/department_edit.ejs',{data:data[0]})

})

router.get('/treatments', async(req,res)=>{

    var sql='select * from department';
    var dept=await exe1(sql);
    var sql1='select * from treatment';
    var treatment=await exe1(sql1);
    res.render('admin/treatments.ejs',{dept:dept,treatment:treatment});
});

router.post('/treatment_save', async(req,res)=>{
    // res.send(req.body);
    // res.send(req.files);
    var {tname,tdepartment,tduration,tprice,tdescription} = req.body;
    if (!req.files || !req.files.timage) {
    return res.send("Please select an image.");
}
    var img1 = req.files.timage;
    var imgname = Date.now() + img1.name;
    var imgpath = path.join(__dirname,'../public/images/',imgname);
    img1.mv(imgpath,(err)=>{});
    var sql = "insert into treatment(tname,tdepartment,tduration,tprice,tdescription,timage) values(?,?,?,?,?,?)";
    var data = await exe1(sql,[tname,tdepartment,tduration,tprice,tdescription,imgname]);
    res.redirect('/admin/treatments');

});

router.get('/doctors',async(req,res)=>{
   var sql='select * from department';
    var dept=await exe1(sql);
    var sql1='select * from doctor';
    var doctor=await exe1(sql1);
    res.render('admin/doctors.ejs',{dept:dept,doctor:doctor});
})

router.post('/doctor_save',async(req,res)=>{
   //res.send(req.body);
 var {doc_name ,doc_specialty ,doc_departmentid ,doc_experience ,doc_fees ,doc_rating ,doc_email,doc_phone ,doc_gender ,doc_password}=req.body
var img1=req.files.doc_image;
var imgname=Date.now()+img1.name;
var imgpath=path.join(__dirname,'../','public/images/',imgname);
   img1.mv(imgpath,(err)=>{})
   var sql="insert into doctor(doc_name ,doc_Specialty ,doc_departmentid ,doc_experience ,doc_fees ,doc_rating ,doc_email,doc_phone ,doc_gender ,doc_password,doc_image)values(?,?,?,?,?,?,?,?,?,?,?)"
var data=await exe1(sql,[doc_name ,doc_Specialty ,doc_departmentid ,doc_experience ,doc_fees ,doc_rating ,doc_email,doc_phone ,doc_gender ,doc_password,imgname]);
//res.send("done");
 res.redirect('/admin/doctors');
})



router.get('/medicines',async(req,res)=>{
   var sql='select * from medicine';
   var medicine=await exe1(sql);
   res.render('admin/medicines.ejs',{medicine:medicine});
});

router.post('/medicine_save',async(req,res)=>{
var {name,category,price,stock,unit,manufacturer,description}=req.body;
var sql="insert into medicine(name,category,price,stock,unit,manufacturer,description) values(?,?,?,?,?,?,?)";
var data=await exe1(sql,
[name,category,price,stock,unit,manufacturer,description]);
// res.send("done");
res.redirect('/admin/medicines');
});

router.get('/medicine_delete/:id',async(req,res)=>{
var id=req.params.id;
var sql="delete from medicine where mid=?";
var data=await exe1(sql,[id]);
res.redirect('/admin/medicines');
});
router.get('/medicines_edit/:id',async(req,res)=>{
var id=req.params.id;
var sql="select * from medicine where mid=?";
var data=await exe1(sql,[id]);
res.render('admin/medicines_edit.ejs',{data:data[0]});
});

router.post('/medicine_update',async(req,res)=>{
var {id,name,category,price,stock,unit,manufacturer,description}=req.body;
var sql="update medicine set name=?,category=?,price=?,stock=?,unit=?,manufacturer=?,description=? where mid=?";
var data=await exe1(sql,[name,category,price,stock,unit,manufacturer,description,id]);
res.redirect('/admin/medicines');
});
module.exports=router;