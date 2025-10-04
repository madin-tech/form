const nameInput = document.getElementById("name-input");
const urlInput = document.getElementById("url-input");
const narxInput = document.getElementById("narx-input");
const sonInput = document.getElementById("son-input");
const tick = document.getElementById("isSale");
const displayBox = document.getElementById("display");
const skidkaInput = document.getElementById("skidka");
const form = document.getElementById("form-left");
const productList = document.getElementById("product-list");
const addBtn = document.getElementById("add");
let updated = null;
let cards = [
    // {
    //     id: 1,
    //     name:"mango",
    //     url:"./images/Image.png",
    //     price:10000,
    //     isSale: true,
    //     sale:0.1,
    //     son:1000,
    // },
];

form.addEventListener("submit", (e)=>{
e.preventDefault();

if(updated){
    updatedCard();
}else{
addCard();
}
renderCards();
})

function addCard() {
    if(nameInput.value.trim()===""){
        alert("name kriting");
        return;
    }
    if(urlInput.value.trim()===""){
        alert("url kriting");
        return;
    }
    if(narxInput.value.trim()===""){
        alert("narxni kriting");
        return;
    }   
    if(sonInput.value.trim()===""){
        alert("sonini kriting");
        return;
    } 
    if(tick.checked && skidkaInput.value.trim()===""){
        alert("skidka foizini kriting");
        return;
    }    
    if(skidkaInput.value>100){
        alert("100 foizdan ortiq kiritolmaysiz");
        return; 
    }      
    const newCard = {
        id:Date.now(),
        name:nameInput.value,
        url:urlInput.value,
        narx:+narxInput.value,
        son:sonInput.value,
        isSale:tick.checked,
        skidka:skidkaInput.value ,
    }
   
   cards.push(newCard);
   renderCards(); 
   clear();
};

function update(id){
  updated = id; 
  addBtn.innerText = "saqlash";

  const card = cards.find(val=>val.id == updated);
    nameInput.value=card.name;
    urlInput.value=card.url;
    narxInput.value=card.narx;
    sonInput.value=card.son;
    skidkaInput.value = card.skidka;
     displayBox.style.display="flex";
     tick.checked = true;
}

function updatedCard(){
const card = cards.find(val=>val.id == updated);
card.name = nameInput.value;
card.url = urlInput.value;
card.narx = narxInput.value;
card.son =  sonInput.value;
card.skidka =  skidkaInput.value;

clear();
}

function deleteCard(id){
  cards = cards.filter((card)=>card.id!==id);
  renderCards();
}

tick.addEventListener("change", ()=>{
   
   if(tick.checked){
    displayBox.style.display="flex";
    skidkaInput.focus();
   }else{
     displayBox.style.display="none";
   }
});

window.addEventListener("DOMContentLoaded", ()=>{
     load();
  renderCards();  
 
});
function renderCards(){
    if(cards==null || cards.length == 0){
       productList.innerHTML = `
       <tr>
       <td colspan="6">
       Hozircha mahsulot yo'q
       </td>
       </tr>
       `
       return;
    };
    saveToStorage();
    productList.innerHTML = cards.map((card)=>{
        return `
     <tr>
    <td><img 
    src="${card.url}" class="img" 
    alt="${card.name}"></td>
    <td>${card.name}</td>
    <td>${card.narx}</td>
    <td>${card.son}</td>
    <td>${card.narx*(100-card.skidka) / 100}</td>
    <td class="btns">
        <button onclick="update(${card.id})" >edit</button>
        <button onclick="deleteCard(${card.id})" >delete</button>
    </td>
</tr>   `
    }).join("");
  
    
} 
function clear(){
    nameInput.value="";
    urlInput.value="";
    narxInput.value="";
    sonInput.value="";
    tick.checked = false;
    skidkaInput.value = "";
     displayBox.style.display="none";
}

function saveToStorage() {
  localStorage.setItem("cards", JSON.stringify(cards));
}
function load() {
    cards = JSON.parse(localStorage.getItem("cards"))|| [];
}