// ...existing code...
var sidenavbar = document.querySelector(".side-navbar")

function openmenu(){
    sidenavbar.style.left="0";
}

function closemenu(){
     sidenavbar.style.left="-70%";
}

// add: visual feedback for contact send button
var contactForm = document.querySelector('.contact');
if (contactForm) {
  var sendBtn = contactForm.querySelector('button[type="submit"], button');
  if (sendBtn) {
    sendBtn.addEventListener('mousedown', function(){ this.classList.add('clicked'); });
    sendBtn.addEventListener('mouseup', function(){ this.classList.remove('clicked'); });
    sendBtn.addEventListener('mouseleave', function(){ this.classList.remove('clicked'); });

    contactForm.addEventListener('submit', function(e){
      // add submitted class for a short time (does not prevent submit)
      sendBtn.classList.add('submitted');
      setTimeout(function(){ sendBtn.classList.remove('submitted'); }, 1500);
    });
  }
}
// ...existing code...