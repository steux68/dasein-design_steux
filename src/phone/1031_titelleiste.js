try{if(localStorage.getItem("dd_gal"))document.documentElement.classList.add("gseen")}catch(e){}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#wsw")){try{localStorage.setItem("dd_gal","1")}catch(x){}document.documentElement.classList.add("gseen")}},true);
