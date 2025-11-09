// 2D Array – Spiral Traversal
// Question: Write a program to print all elements of a 2D array in spiral order (clockwise).
// Input:
// const matrix = [
// [1, 2, 3, 4],
// [5, 6, 7, 8],
// [9, 10, 11, 12],
// [13, 14, 15, 16]
// ];
// Expected Output:
// 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10
 

let matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16]
];

let top = 0;
let bottom = 3;
let left = 0;
let right = 3;

let results = [];

while (top <= bottom && left <= right) {

  for (let i = left; i <= right; i++) {
    results.push(matrix[top][i]);
  }
  top++;

  for (let i = top; i <= bottom; i++) {
    results.push(matrix[i][right]);
  }
  right--;

  for (let i = right; i >= left; i--) {
    results.push(matrix[bottom][i]);
  }
  bottom--;

  for (let i = bottom; i >= top; i--) {
    results.push(matrix[i][left]);
  }
  left++;
}

console.log(results.join(" "));


// Array of Objects – Group by Department
// Question: You are given an array of employee objects. Write a program to group employees by department and count how many employees belong to each department.
// Input:
// const employees = [
// { name: "Amit", dept: "IT" },
// { name: "Riya", dept: "HR" },
// { name: "Meena", dept: "IT" },
// { name: "Sohan", dept: "Finance" },
// { name: "Raj", dept: "HR" }
// ];
// Expected Output:
// {
// IT: 2,
// HR: 2,
// Finance: 1
// }



const employees = [
  { name: "Amit", dept: "IT" },
  { name: "Riya", dept: "HR" },
  { name: "Meena", dept: "IT" },
  { name: "Sohan", dept: "Finance" },
 { name: "Raj", dept: "HR" }
];

let count = {};


for (let emp of employees) {
  let d = emp.dept;
  if (count[d] == undefined) {
    count[d] = 1;
  } else {
    count[d]++;
  }
}

console.log(count);



// Question: Write a program to filter students whose names include a given substring (case insensitive) and then sort them alphabetically by name.
// Input:
// const students = [
// { name: "Swaraj", score: 85 },
// { name: "Rohit", score: 90 },
// { name: "Samiksha", score: 88 },
// { name: "Samar", score: 92 },
// { name: "Anchal", score: 80 }
// ];
// const keyword = "sa";
// Expected Output:
// Filtered and Sorted Students:
// [
// { name: "Samiksha", score: 88 },
// { name: "Samar", score: 92 },
// { name: "Swaraj", score: 85 }
// ]


const students = [
  { name: "Swaraj", score: 85 },
  { name: "Rohit", score: 90 },
  { name: "Samiksha", score: 88 },
  { name: "Samar", score: 92 },
  { name: "Anchal", score: 80 }
];

let keyword = "sa";
let result = [];


for (let i = 0; i < students.length; i++) {
  let name = students[i].name.toLowerCase();
  if (name.indexOf(keyword.toLowerCase()) != -1) {
    result.push(students[i]);
  }
}   


console.log("Filtered and Sorted Students:");
console.log(result);



// String Manipulation – Longest Word
// Question: Write a program to find the longest word in a given string. Ignore punctuation and handle multiple spaces properly.
// Input:
// const str = "JavaScript is an amazing programming language!";
// Expected Output:
// Longest word: programming
// 5

const stringmanipulation=(str)=>{

    let arrStr=str.split(" ");
    let maxLength=0;
    let maxStr="";
    
        for(let i=0;i<arrStr.length;i++){
            if(arrStr[i].length>maxLength){
                maxLength=arrStr[i].length
                maxStr=arrStr[i]
            }
        }
       
        return maxStr
}
console.log(stringmanipulation("JavaScript is an amazing programming language"))