
let btnmenu = document.getElementById('btn-abrir')
let menu = document.getElementById('menu-mobile')
let overlay = document.getElementById('overlay-mobile')

btnmenu.addEventListener('click', ()=>{
    menu.classList.add('abre-menu')
})

menu.addEventListener('click', ()=>{
    menu.classList.remove('abre-menu')
})

overlay.addEventListener('click', ()=>{
    menu.classList.remove('abre-menu')
})

