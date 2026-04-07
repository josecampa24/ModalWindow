'use strict';
const modal= document.querySelector(`.modal`);
const overlay= document.querySelector(`.overlay`);
const btnCloseModal= document.querySelector(`.close-modal`);
const btnsShowModal= document.querySelectorAll(`.show-modal`);


  const CloseModal= function(){
        modal.classList.add(`hidden`);
        overlay.classList.add(`hidden`);}

        const OpenModal=function(){
console.log(`presionaste el boton`);
modal.classList.remove(`hidden`);
overlay.classList.remove(`hidden`);

    }

for (let i = 0 ; i < btnsShowModal.length; i++)
    btnsShowModal[i].addEventListener(`click`,OpenModal);
    btnCloseModal.addEventListener(`click`,CloseModal);
    overlay.addEventListener(`click`,CloseModal);

    document.addEventListener(`keydown`,function(e){
        
    if (e.key===`Escape`){
        CloseModal();
    }});

    

    