// variables
const $header = document.querySelector('.header')
const $nav = document.querySelector('.nav')
const $abrirMenu = document.querySelector('.abrir-menu')
const $cerrarMenu = document.querySelector('.cerrar-menu')


$abrirMenu.addEventListener("click", () => {
    $header.classList.add('active')
    $nav.classList.add('active')
})

$cerrarMenu.addEventListener("click", () => {
    $header.classList.remove('active')
    $nav.classList.remove('active')
})




const sobremi = document.getElementById('sobremi')
console.log(sobremi.offsetHeight);

