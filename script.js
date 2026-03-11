//1

let employees=[
    {name:"Ravi",salary:25000},
    {name:"Meenu",salary:60000},
    {name:"Arun",salary:45000},
    {name:"Priya",salary:80000},
    {name:"John",salary:30000},
]

let greaterthan = employees.filter(emp=>
     emp.salary > 40000)
console.log(greaterthan);

let first = employees.find(emp=>
     emp.salary > 70000)
console.log(first);

let totalsalary = employees.reduce(
    (sum,emp)=>sum+emp.salary,0)
console.log(totalsalary);

let below = employees.some(emp=>
     emp.salary < 20000)
console.log(below);

let above = employees.every(
    emp => emp.salary > 20000)
console.log(above);


//2

let products = ["laptop","tablet","smartwatch","mobile",]

console.log(products.includes("tablet"));
console.log(products.indexOf("mobile"));
console.log(products.lastIndexOf("mobile"));
console.log(products.includes("camera"));


//3

let username = " naveenkuamr  "

let trimmed=username.trim()
console.log(trimmed);

console.log(trimmed.toUpperCase());
console.log(trimmed.toLowerCase());
console.log(trimmed.slice(0,6));



//4

let games=["cricket","football","hockey","tennis"]

games.forEach(game=>{
    console.log(game);
    
})


let newgames = games.map(game=> "Game : " +game)
console.log(newgames);

//5

let marks=[45,90,23,67,88,12]

let asc=marks.slice().sort((a,b)=>a-b)

 console.log(asc);

 let des = marks.slice().sort((a,b)=>b-a)
 console.log(des);

 console.log(marks.reverse());
 
 //6

 let salaries = [10000,20000,30000,40000]

 let total=salaries.reduce((sum,val)=>sum+val)
 console.log(total);

 let average=total/salaries.length
 console.log(average);

 //7

 let url ="www-stackly-com"
 let arr = url.split("-")
 console.log(arr);


 //8

 let role = "python developer"
 console.log(role.replace("python","javascript"));

 console.log(role.startsWith("python"));

 console.log(role.endsWith("developer"));
 
 
 //9


 let data=[1,2,[3,4,[5,6]]]
let flatarry=data.flat(Infinity)
 console.log(flatarry);
 
 ///10


 let sports = ["cricket","football","tennis","hockey","golf"]

  console.log(sports.slice(1,3));
  console.log(sports.slice(0,3));
  
  
 
 
 
 







    
