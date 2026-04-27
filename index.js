//! module
//? common js 
// const {add, sub} = require("./math");

//* ESmodule
//  default import 
// import add from "./esmodule.js";

//?  named import

// import {add, sub} from "./esmodule.js";
// console.log(add(12, 2));
// console.log(sub(12, 2));
// types of module
// ? common js => require()
//? ESmodule => import/export keyword 

//? custom module
//? third party module => npm
//? inbuilt module => fs, os, http, package   

let user = {
    name: "john",
    email: "john@gmail.com",
};

const json = JSON.stringify(user);
console.log(user);
console.log(json);
console.log(JSON.parse(json));

//? npm, pnpm, yarn
//? npm init => initialize empty node project  
//? npm init -y => initialize empty node project
//? npm run <script-name> => run script
//? npm instal <package name> -> npm i <pkg_name>
//? npm instal <package name>@version -> npm i <pkg_name>
//  npm i url@version
//? npm uninstall <pkg_name>    