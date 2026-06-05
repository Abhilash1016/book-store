const books = [
{
id:1,
name:"Python Programming",
price:499,
image:"https://365datascience.com/resources/blog/2017-11-Programming-in-900-words-min.png"
},
{
id:2,
name:"Java Fundamentals",
price:599,
image:"https://roboprenr.com/media/images/java_programming_fundamentals.jpg"
},
{
id:3,
name:"Web Development",
price:699,
image:"https://infidata.in/assets/img/courses/web-development-training-in-bangalore.jpg"
},
{
id:4,
name:"Data Science",
price:799,
image:"https://tse2.mm.bing.net/th/id/OIP.xZMzIOy_iXVZTA6HAUb13AHaE1?pid=Api&P=0&h=180"
}
];

let cart = [];

function displayBooks(bookList){

const container =
document.getElementById("bookContainer");

container.innerHTML="";

bookList.forEach(book=>{

container.innerHTML += `
<div class="book">
<img src="${book.image}">
<h3>${book.name}</h3>
<p>₹${book.price}</p>
<button onclick="addToCart(${book.id})">
Add To Cart
</button>
</div>
`;

});
}

displayBooks(books);

function addToCart(id){

const book =
books.find(item=>item.id===id);

cart.push(book);

updateCart();
}

function updateCart(){

document.getElementById("cartCount")
.innerText = cart.length;

let cartHtml="";

let total=0;

cart.forEach((item,index)=>{

total += item.price;

cartHtml += `
<p>
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">
Remove
</button>
</p>
`;

});

document.getElementById("cartItems")
.innerHTML = cartHtml;

document.getElementById("total")
.innerText = total;
}

function removeItem(index){

cart.splice(index,1);

updateCart();
}

document.getElementById("search")
.addEventListener("keyup",function(){

let value =
this.value.toLowerCase();

let filtered =
books.filter(book =>
book.name.toLowerCase().includes(value)
);

displayBooks(filtered);

});

document.getElementById("darkBtn")
.addEventListener("click",function(){

document.body.classList.toggle("dark");

});

function checkout(){

if(cart.length===0){
alert("Cart is Empty");
return;
}

alert("Payment Successful!\nOrder Placed.");

cart=[];

updateCart();

}