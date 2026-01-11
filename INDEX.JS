const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
let app = express();
const path = require('path');
const methodOverride = require('method-override');

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));



const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'db_company',
  password: 'rayy3748',
});

// let q = "insert into games (id, name, genre, release_date, price) values ?";
// let datas = [
//             ["6", 'The Witcher 4', "2", '2015-05-22', "2100"],
//             ["7", 'Cyberpunk 2077', "1", '2020-12-10', "2500"],
//             ["8", 'Minecraft', "2", '2011-11-18', "1500"],
//             ["9", 'Fortnite', "3", '2017-07-21', "0"],
//             ["11", 'Among Us', "4", '2018-06-15', "500"],
          // ];
          
let getrandom=()=> {
  return [
     faker.string.uuid(),
     faker.internet.username(),
     faker.internet.email(),
     faker.internet.password(),
  ];
}

// let p = "insert into users (user_id, username, email, password) values ?"
// let datas = [];
// for(let i=1; i<=100; i++){
//   datas.push(getrandom());
// }



app.listen("3000", ()=>{
  console.log("Server started on port 3000");
});

// home route
app.get("/", (req, res)=>{
  let q = "SELECT count(*) FROM users";
  try{
  const conn =connection.query(q,( err,result)=>{
    if(err) throw err;
    let count = result[0]['count(*)'];
    res.render("home.ejs", { count });
  })
}catch(err){
  console.log(err);
  res.send("Error occurred");
}
connection.end();
});

// all users route
app.get("/users", (req, res)=>{
  let q = "SELECT * FROM users";
  try{
  const conn =connection.query(q,( err,users)=>{
    if(err) throw err;
    res.render("user.ejs", { users });
  })
}catch(err){
  console.log("error due to database");
}
});

// updating data route
app.get("/user/:id/edit", (req, res)=>{
     let { id } = req.params;
     let q = `SELECT * FROM users WHERE user_id = '${id}'`;
       try{
         const conn =connection.query(q,( err,result)=>{
         if(err) throw err;
        let user = result[0];
        res.render("edit.ejs", { user });
  })
}catch(err){
  console.log("error due to database");
}
});

app.patch("/user/:id", (req, res)=>{
     let { id } = req.params;
     let {password: newPassword, username: newUsername} = req.body;
     let q = `SELECT * FROM users WHERE user_id = '${id}'`;

    try{
      const conn =connection.query(q,( err,result)=>{
         if(err) throw err;
         if(newPassword != result[0].password){
          res.send("Password does not match");
         }else{
        let updateQ = `UPDATE users SET username='${newUsername}' WHERE user_id='${id}'`;
        connection.query(updateQ, (err, result)=>{
          if(err) throw err;
          res.redirect("/users");
        });
         };
        
         })
       }catch(err){
  console.log("error due to database");
}
});



// adding new user route

app.get("/user/new", (req, res)=>{
      res.render("new.ejs");
});

app.post("/user/new", (req, res)=>{
      let { user_id,username, email, password } = req.body;
      let q = `INSERT INTO users (user_id, username, email, password) VALUES ('${user_id}', '${username}', '${email}', '${password}')`;
      try{
        const conn =connection.query(q,( err,result)=>{
           if(err) throw err;
           res.redirect("/users");
         })
       }catch(err){
  console.log("error due to database"); }}  
);






// deleting data route

app.get("/user/:id/delete", (req, res)=>{
      let { id } = req.params;
      res.render("delete.ejs", { id });

});
app.delete("/user/:id", (req, res)=>{
      let { id } = req.params;
      let q = `DELETE FROM users WHERE user_id='${id}'`;
      try{
        const conn =connection.query(q,( err,result)=>{
           if(err) throw err;
           res.redirect("/users");
         })
       }catch(err){
  console.log("error due to database"); 
}});

// app.delete("/user/:id", (req, res)=>{
//     let { id } = req.params;
//      let {password: newPassword, email : newemail} = req.body;
//      let q = `SELECT * FROM users WHERE user_id = '${id}'`;

//     try{
//       const conn =connection.query(q,( err,result)=>{
//          if(err) throw err;
//          if((newPassword != result[0].password) ||(newemail != result[0].email)){
//           res.send("Password does not match");
//          }else{
//           let deleteQ = `DELETE FROM users WHERE user_id='${id}'`;
//         connection.query(deleteQ, (err, result)=>{
//           if(err) throw err;
//           res.redirect("/users");
//         });
//          };
        
//          })
//        }catch(err){
//   console.log("error due to database");
// }
// });

// deleting data route

// app.get("/user/:id/delete", (req, res) => {
//   let { id } = req.params;
//   res.render("delete.ejs", { id });
// });

// app.delete("/user/:id", (req, res) => {
//   let { id } = req.params;
//   let { password: newPassword, email: newEmail } = req.body;

//   let q = `SELECT * FROM users WHERE user_id = '${id}'`;

//   connection.query(q, (err, result) => {
//     if (err) {
//       console.log("database error");
//       return res.send("Database error");
//     }

//     // ✅ user not found check
//     if (result.length === 0) {
//       return res.send("User not found");
//     }

//     // ✅ correct validation logic
//     if (
//       newPassword !== result[0].password ||
//       newEmail !== result[0].email
//     ) {
//       return res.send("Password or email does not match");
//     }

//     let deleteQ = `DELETE FROM users WHERE user_id='${id}'`;

//     connection.query(deleteQ, (err) => {
//       if (err) {
//         console.log("delete error");
//         return res.send("Delete failed");
//       }

//       res.redirect("/users");
//     });
//   });
// });





// try{
//   const conn =connection.query(p , [datas],( res,err)=>{
//     if(err) throw err;
//     console.log(res);
//   })
// }catch(err){
//   console.log(err);
// }
// connection.end();