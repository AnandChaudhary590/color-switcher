let randomBtn = document.querySelector('.randomBtn')
let colorInput = document.querySelector('#colorInput')
let applyBtn  = document.querySelector('.applyBtn')
let currentColorValue = document.querySelector('.currentColorValue')
let container = document.querySelector('.container')

//console.log(randomBtn, colorInput, applyBtn, currentColorValue);

const colorArray = ['red', 'blue', 'pink', 'orange', 'yellow',  'cyan', 'tomato', 'lightcoral', 'acque', 'white', 'black', 'lightseagreen', 'green']

const generateRandomColor = ()=>{
    const randomNumber = Math.floor(Math.random()*colorArray.length)
    return colorArray[randomNumber]
}


const changeColor = (color)=>{
    container.style.backgroundColor = color;
    currentColorValue.innerHTML = color;
}


const handleRandomBtnClick =()=>{
    let color = generateRandomColor();
    changeColor(color);
}
const handleApplyBtnClick = ()=>{
    const color = colorInput.value;
    changeColor(color)
}


randomBtn.addEventListener('click',handleRandomBtnClick)
applyBtn.addEventListener('click', handleApplyBtnClick)

