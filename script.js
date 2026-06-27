let fdiv = document.getElementById('fdiv')
let finput = document.getElementById('finput')
let fbtn = document.getElementById('fbtn')
let sdiv = document.getElementById('sdiv')
let stxt = document.getElementById('stxt')
let error = document.getElementById('error')


fbtn.addEventListener ("click", ()=>{

   if (finput.value == ''){
    error.innerHTML = 'plese enter your name'
   }
   else{
  let username = finput.value ;
 stxt.innerHTML = `welcome sir ${username || 'guests'}`;
  fdiv.style.display = "none";
  sdiv.style.display = "flex";
}

});

let sbtn = document.getElementById ('sbtn')
let sinput = document.getElementById ('sinput')
let tdiv = document.getElementById ('tdiv')
let serror = document.getElementById('serror')

sbtn.addEventListener("click", ()=>{

if(sinput.value == ''){
  serror.innerText = 'plese enter your number'
}
 
else if (sinput.value <1  || sinput.value >10 ){
  serror.innerText = 'enter your number 1 to 10'
}else{
  sdiv.style.display = 'none';
  tdiv.style.display = 'flex'
}

});



let tbtn = document.getElementById ('tbtn')
let tinput = document.getElementById ('tinput')
let txt4 = document.getElementById ('txt4')
let div4 = document.getElementById ('div4')
let terror = document.getElementById("terror")


tbtn.addEventListener('click',()=>{
  if(tinput.value == ''){
    terror.innerText = 'plese enter your name player two' + tinput.value
  }
  else{
    tdiv.style.display ='none';
    div4.style.display = 'flex';
    txt4.innerHTML = `welcome to ${tinput.value}`;
  }
})

//  let txt4 = document.getElementById ('txt4') 
 let result = document.getElementById ('h4')
 let btn4 = document.getElementById ('btn4')
 let input4 = document.getElementById('input4')
 let error4 = document.getElementById ('error4')


  let courser = 5;

  btn4.addEventListener('click', ()=>{

    if (input4.value == ''){
      error4.innerHTML = 'plese enter your namber'
    }
    if(input4.value <1  || input4.value >10){
      error4.innerHTML = 'plese enter nmber 1 to 10' + tinput.value
    }else{
      error4.innerHTML = ''
      if(sinput.value == input4.value){
        txt4.innerHTML = 'player one' + finput.value + 'winner'
      }else{
        error4.innerHTML = courser--;
        if(courser == 0)
          error4.style.display = 'none';
        input4.style.display = 'none';
        btn4.style.display = 'none';
        txt4.innerHTML = 'player one ' + finput.value + 'winner'
      }

    }

  })


  //   if(input4.value == ""){
  //     error4.innerHTML = "plese enter your nunber" + tinput.value
  //   }
  //  if(input4.value >10 && 1< input4.value){
  //   error4.innerHTML = "plese enter a number between 1 to 10"
  //  }else{
  //   error4.innerHTML = ""
  //   if ( sinput.value == input4.value ) {
  //     txt4.innerHTML = "player one" + finput.value + "youre winner"
  //   }else{
  //     error4.innerHTML = courser--;
  //     if(courser == 0){
  //       error4.style.display = 'none';
  //       input4.style.display = 'none';
  //       btn4.style.display = 'none';
  //       txt4.innerHTML= 'player one ' + finput.value + 'your winner'
  //     }
  //   }
  //  }




//  result.innerHTML = counter;
 
  //  btn4.addEventListener("click",()=>{

  //  if(input4.value == ""){
  //   error4.innerHTML = 'enter your nmber' + tinput.value
  //  }
  //  if(input4.value >10 && 1< input4.value) {
  //   error4.innerHTML = "plese number your 1 to 10"
  //  } else{
  //   error4.innerHTML = ""
  //   if(sinput.value == input4.value){
  //     txt4.innerHTML = 'player one ' + sinput.value + "youre winner"
  //   }else{
  //     error4.innerHTML =counter--;
  //     input4.value == "";
  //     if(counter == 0){
  //       error4.style.display = 'none'
  //       input4.style.display = 'none'
  //       btn4.style.display = 'none'
  //     }
  //   }
  //  }                                     

  //  })




  // if (input4.value == ''){
  //   error4.innerHTML = 'plese enter your number' + tinput.value
  // }
  // if(input4.value >10 && 1< input4.value ){
  //   error4.innerHTML = 'plese enter a number 1 to 10'
  // }else{
  //   error4.innerHTML = ''
  //   if (sinput.value == input4.value) {
  //     txt4.innerHTML = "player one " + finput.value + "your winner"
  //   }else{
  //     error4.innerHTML = counter--;
  //     input4.value == ""
  //     if (counter == 0) {
  //       txt4.innerHTML = "player one " + finput.value + "your winner"
        
  //     }
  //   }
  // }





//   if(counter <=1 && sinput.value !== input4.value){

//     input4.style.display ='none'
//     btn4.style.display = 'none'

//     result.innerHTML = ''
    
//     let img = document.createElement ('img')

//     img.src ='img/premium_vector-1720102933728-28fcaae2aa97.avif'

//     result.appendChild(img)

//     btn4.visavale = true;
//     return;
//   }

//   if(sinput.value === input4.value ){

//     result.innerHTML = '' 

//   let img = document.createElement ('img') 
//   img.src = 'img/istockphoto-2196056301-612x612.webp'
//   result.appendChild(img)
//   }
//   else{

// --counter
// result.innerHTML = counter;
// input4.value =''

//   }

//  })