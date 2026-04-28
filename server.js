//
//  path module
// import path from "path";
// import { fileURLToPath } from "url";
// import fs from "fs";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const url = "./src/folder/file.js";
// console.log(path.extname(url));
// console.log(path.basename(url));
// console.log(path.dirname(url));
// const dir = path.join("../", "base", url);
// const abs = path.resolve("../server.js");
// console.log(dir);
// console.log(path.resolve("./", abs));

// import fs from "fs";

// fs.writeFile("./file.txt", "\nText file content", (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log("Write file completed");
// });

// fs.readFile("./file.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log(data);
// });
// console.log(fs.existsSync("./file.txt"));

// if (fs.existsSync("./file.txt")) {
//   fs.unlink("./file.txt", (err) => {
//     if (err) {
//       console.log(err);
//       return;
//     }
//     console.log("Delete file completed");
//   });
// } else {
//   console.log("no such file");
// }

// fs.mkdir("./folder/dir", { recursive: true }, (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log("folder created");
// });

// fs.rename
// fs.copyFile
