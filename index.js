   // reserved variable
   var num1=15;
  var value=document.querySelector(".number");
  var click=document.querySelector(".count");
  var reset=document.querySelector(".reset");

//   function to click
  click.addEventListener("click",function() {
   num1++;
   value.innerHTML=num1;   
  });
    reset.addEventListener("click",function() {
     value.innerHTML=15;  
  });