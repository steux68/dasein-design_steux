/* Seitenmenü: oberste Ebene der Zurück-Taste. Muss vor allen anderen AppBack.add() stehen. */
if(window.AppBack)AppBack.add({open:function(){return !!window.bmAuf&&bmAuf();},close:function(){bmZu();}});
