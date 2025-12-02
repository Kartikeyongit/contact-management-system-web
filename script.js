let data=JSON.parse(localStorage.getItem("contacts")||"[]");

function save(){localStorage.setItem("contacts",JSON.stringify(data));display();}

function add(){
let n=document.getElementById("name").value;
let p=document.getElementById("phone").value;
let e=document.getElementById("email").value;
if(n&&p&&e){data.push({name:n,phone:p,email:e});save();}
}

function display(){
let s=document.getElementById("search").value.toLowerCase();
let t=document.getElementById("table");
t.innerHTML="<tr><th>Name</th><th>Phone</th><th>Email</th><th>Update</th><th>Delete</th></tr>";
data.forEach((c,i)=>{
if(c.name.toLowerCase().includes(s)||c.phone.includes(s)){
t.innerHTML+=`<tr>
<td>${c.name}</td>
<td>${c.phone}</td>
<td>${c.email}</td>
<td><button onclick="upd(${i})">Edit</button></td>
<td><button onclick="del(${i})">X</button></td>
</tr>`;
}
});
}

function del(i){data.splice(i,1);save();}
function upd(i){
let n=prompt("New Name",data[i].name);
let p=prompt("New Phone",data[i].phone);
let e=prompt("New Email",data[i].email);
if(n&&p&&e){data[i]={name:n,phone:p,email:e};save();}
}

display();
