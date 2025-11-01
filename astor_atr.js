function menuToggleButton(){
  const menuButton = document.querySelector('.menu');
  const navBar = document.querySelector('nav');

  if(!navBar.classList.contains('navbar')){
    navBar.classList.add('navbar');
  }
}

function returnMenu(){
  const navBar = document.querySelector('nav');
  const returnButton = document.querySelector('.return');

  if(navBar.classList.contains('navbar')){
    navBar.classList.remove('navbar');
  }
}