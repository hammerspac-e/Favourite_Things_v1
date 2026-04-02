let imgFruitEl = document.querySelector('img');

run();

function run(){
if (sessionStorage.getItem('kfruitName') === 'honeydew'){
imgFruitEl.src = "Fruits_Imgs/honeydewSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'strawberry'){
imgFruitEl.src = "Fruits_Imgs/strawberrySaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'banana'){
imgFruitEl.src = "Fruits_Imgs/bananaSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'tamarind'){
imgFruitEl.src = "Fruits_Imgs/tamarindSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'mango'){
imgFruitEl.src = "Fruits_Imgs/mangoSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'pomegranate'){
imgFruitEl.src = "Fruits_Imgs/pomegranateSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'figs'){
imgFruitEl.src = "Fruits_Imgs/figSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'mandOrange'){
imgFruitEl.src = "Fruits_Imgs/mandOrangeSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'tangerine'){
imgFruitEl.src = "Fruits_Imgs/tangerineSaturated.png";
} else if (sessionStorage.getItem('kfruitName') === 'grapes'){
imgFruitEl.src = "Fruits_Imgs/grape.png";
} else if (sessionStorage.getItem('kfruitName') === 'watermelon'){
imgFruitEl.src = "Fruits_Imgs/watermelon.png";
} else if (sessionStorage.getItem('kfruitName') === 'pomelo'){
imgFruitEl.src = "Fruits_Imgs/pomelo.png";
} else if (sessionStorage.getItem('kfruitName') === 'goldKiwi'){
imgFruitEl.src = "Fruits_Imgs/goldenKiwi.png";
} else if (sessionStorage.getItem('kfruitName') === 'grapeTomato'){
imgFruitEl.src = "Fruits_Imgs/grapeTomato.png";
} else if (sessionStorage.getItem('kfruitName') === 'tomato'){
imgFruitEl.src = "Fruits_Imgs/tomato.png";
}

console.log(imgFruitEl.src);
}
