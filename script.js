const data={

beach:[

{

name:"Whitehaven Beach",

image:"images/beach1.jpg",

description:"Beautiful white sand beach in Australia."

},

{

name:"Bora Bora Beach",

image:"images/beach2.jpg",

description:"Crystal clear water in French Polynesia."

}

],

temple:[

{

name:"Golden Temple",

image:"images/temple1.jpg",

description:"Famous Sikh temple in India."

},

{

name:"Angkor Wat",

image:"images/temple2.jpg",

description:"Largest religious monument in Cambodia."

}

],

japan:[

{

name:"Mount Fuji",

image:"images/japan1.jpg",

description:"Japan's highest mountain."

},

{

name:"Tokyo",

image:"images/japan2.jpg",

description:"Capital city of Japan."

}

]

};

function search(){

const value=document

.getElementById("searchInput")

.value

.toLowerCase()

.trim();

const results=document.getElementById("results");

results.innerHTML="";

if(!data[value]){

results.innerHTML="<h2>No recommendations found.</h2>";

return;

}

data[value].forEach(place=>{

results.innerHTML+=`

<div class="card">

<img src="${place.image}">

<h3>${place.name}</h3>

<p>${place.description}</p>

</div>

`;

});

}

function clearResults(){

document.getElementById("results").innerHTML="";

document.getElementById("searchInput").value="";

}