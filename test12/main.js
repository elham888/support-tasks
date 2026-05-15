var Myinput = document.getElementById('Myinput');

Myinput.onfocus = function(){
    'use strict';
    this.setAttribute('data-place',this.getAttribute('placeholder'));
    this.setAttribute('placeholder','');
};
Myinput.onblur = function(){
    'use strict';
    this.setAttribute('placeholder',this.getAttribute('data-place'));
    this.setAttribute('data-place','');
    
};