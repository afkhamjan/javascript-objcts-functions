let btn2 = document.querySelector('button')
btn2.addEventListener('click' ,inputMsg);

function inputMsg(){
    let name = prompt('enter name of student')
    btn2.textContent = 'roll no. 1 ' +name
}