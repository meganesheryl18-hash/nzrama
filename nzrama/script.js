




const navigation=
document.getElementById("navigation");
const bouton = 
document.getElementById("menuBTN");

bouton.addEventListener("click", function(){
    if (navigation.style.display==="none"){
    navigation.style.display="block";
}else{

    navigation.style.display="none";
}

});



