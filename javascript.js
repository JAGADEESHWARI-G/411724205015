console.log("print statement")
const a1=10;
const b1=20;
console.log(a1+b1)
const str1="jaga"
console.log(str1)
const arr1=[11,11.01,"sj",true]
for(let i=0;i<arr1.length;i++){
console.log(arr1[i])
}
console.log("jaga");
const a2=6;
const b2=30;
console.log(a2+b2);
const str2="thalapathy"
console.log(str2);
const arr2=[3,3.6,"heart❤️",false];
console.log(arr2);
for (let i=0;i<arr2.length;i++){
    console.log(arr2[i]);
}
arr1.push("jagadha");
console.log(arr1);
arr1.pop();
console.log(arr1);
// syntax of function: function fun_name(){}
function ex(){
    console.log("written something");
}
const ptag=document.getElementById("ptag")
ptag.innerHTML="im jaga"

const input=document.getElementById("input")
const output=document.getElementById("inputField")

input.addEventListener("input", ()=>{
    output.textContent=input.value
})
 const first = document.createElement("h1")
 first.textContent = "im gonna achieve this"
 document.body.appendChild(first)

 first.remove()