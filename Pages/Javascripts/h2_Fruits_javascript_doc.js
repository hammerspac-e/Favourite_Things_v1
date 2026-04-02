//SOUNDS
const honeydewSlow = new Audio('Fruits/Fruits_Audio/honeydewSlow.mp3');
const britStrawberry = new Audio('Fruits/Fruits_Audio/britStrawberry.mp3');
const britBanana = new Audio('Fruits/Fruits_Audio/britBanana.mp3');
const britTamarind = new Audio('Fruits/Fruits_Audio/britTamarind.mp3'); 
const britMango =  new Audio('Fruits/Fruits_Audio/britMango.mp3'); 
const hindPomegranate = new Audio('Fruits/Fruits_Audio/hindPomegranate.mp3');
const britFigs = new Audio('Fruits/Fruits_Audio/britFigs.mp3');
const britMandOrange = new Audio('Fruits/Fruits_Audio/britMandOrange.mp3'); 
const britTangerine = new Audio('Fruits/Fruits_Audio/britTangerine.mp3'); 
const britGrapes = new Audio('Fruits/Fruits_Audio/britGrapes.mp3'); 
const britWatermelon = new Audio('Fruits/Fruits_Audio/britWatermelon.mp3'); 
const taiPomelo = new Audio('Fruits/Fruits_Audio/taiPomelo.mp3'); 
const britGoldKiwi = new Audio('Fruits/Fruits_Audio/britGoldKiwi.mp3');
const britGrapeTomato = new Audio('Fruits/Fruits_Audio/britGrapeTomato.mp3');
const britTomato = new Audio('Fruits/Fruits_Audio/britTomato.mp3');


//VAR
const fruitList = document.querySelectorAll('li');

let topPos;
let rightPos;

let boundingRectEl = document.getElementById('boundingRect');

let openedWindow;

let windowNumb; //windowNumb = 0 at start of website
let windowNumb2;

let fruitNumb; 
let fruitName; 

//PLAY SOUND
fruitList.forEach((li)=>{
li.addEventListener('click', ()=>{
if(li === fruitList.item(0) || li === fruitList.item(29)){
sessionStorage.setItem('kfruitName','honeydew');
honeydewSlow.play();
} else if (li === fruitList.item(1) || li === fruitList.item(15)){
sessionStorage.setItem('kfruitName','strawberry');
britStrawberry.play();
} else if (li === fruitList.item(2) || li === fruitList.item(16)){
sessionStorage.setItem('kfruitName','banana');
britBanana.play();
} else if (li === fruitList.item(3) || li === fruitList.item(17)){
sessionStorage.setItem('kfruitName','tamarind');
britTamarind.play();
} else if (li === fruitList.item(4) || li === fruitList.item(18)){
sessionStorage.setItem('kfruitName','mango');
britMango.play();
} else if (li === fruitList.item(5) || li === fruitList.item(19)){
sessionStorage.setItem('kfruitName','pomegranate');
hindPomegranate.play();
} else if (li === fruitList.item(6) || li === fruitList.item(20)){
sessionStorage.setItem('kfruitName','figs');
britFigs.play();
} else if (li === fruitList.item(7) || li === fruitList.item(21)){
sessionStorage.setItem('kfruitName','mandOrange');
britMandOrange.play();
} else if (li === fruitList.item(8) || li === fruitList.item(22)){
sessionStorage.setItem('kfruitName','tangerine');
britTangerine.play();
} else if (li === fruitList.item(9) || li === fruitList.item(23)){
sessionStorage.setItem('kfruitName','grapes');
britGrapes.play();
} else if (li === fruitList.item(10) || li === fruitList.item(24)){
sessionStorage.setItem('kfruitName','watermelon');
britWatermelon.play();
} else if (li === fruitList.item(11) || li === fruitList.item(25)){
sessionStorage.setItem('kfruitName','pomelo');
taiPomelo.play();
} else if (li === fruitList.item(12) || li === fruitList.item(26)){
sessionStorage.setItem('kfruitName','goldKiwi');
britGoldKiwi.play();
} else if (li === fruitList.item(13) || li === fruitList.item(27)){
sessionStorage.setItem('kfruitName','grapeTomato');
britGrapeTomato.play();
} else if (li === fruitList.item(14) || li === fruitList.item(28)){
sessionStorage.setItem('kfruitName','tomato');
britTomato.play();
}

topPos= li.getBoundingClientRect().top;
rightPos= li.getBoundingClientRect().right;
//boundingRectEl.style.height = String(topPos) + "px";
//boundingRectEl.style.width = String(rightPos) + "px";

openWindow();

//COMMENT BOUNDING RECT EL DIMENSIONS
//console.log("topPos of " + li.textContent + " = " + topPos);
//console.log("rightPos of " + li.textContent + " = " + rightPos);
//console.log(boundingRectEl.offsetHeight); 
//console.log(boundingRectEl.offsetWidth); 

});
});

function openWindow(){
    if (windowNumb !== 1 && windowNumb2 !== 1){
        windowNumb = 1;
        fruitSite();
    } else if (windowNumb !== 1 && windowNumb2 === 1){
        openWindow2(); 
    } else {
        windowNumb = 0;
        openedWindow.close();
        openWindow();
    }
}

function openWindow2(){
    if (windowNumb2 !== 1){
        windowNumb2 = 1;
        fruitSite();
    } else {
        windowNumb2 = 0;
        openedWindow.close();
        openWindow();
    }
}

function fruitSite(){
//console.log(topPos + " " + rightPos);
var features = `resizable=no,scrollbars=0,width=${256},height=${256},top=${topPos},left=${rightPos}`;
openedWindow = open("./Fruits/displayEachFruitPic.htm", "_blank", features);
}