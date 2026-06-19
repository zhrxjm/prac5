let weighth=document.querySelector('#weight')
let height=document.querySelector('#height')
let enterweight=document.querySelector('#weight-val')
let enterheight=document.querySelector('#height-val')
let result=document.querySelector('#result')
let category=document.querySelector('#category')

 function calculate(){
       let newweight=weighth.value
       let newheight=height.value
       enterweight.innerHTML=newweight + 'kg'
       enterheight.innerHTML=newheight + 'cm'
       let newresult=newweight/ (Math.pow(newheight/100 , 2))
       result.innerHTML= newresult.toFixed(1)
       if(newresult<18.5){
           category.innerHTML='Underweight'
           result.style.color='yellow'
       }
       else if(18.5<newresult && newresult<25.9){
              category.innerHTML='Normal weight'
              result.style.color='green'
              
       }
       else if (25.9<newresult && newresult<30){
              category.innerHTML='obese'
              result.style.color='red'
              
       }
       else if(newresult>30){
        category.innerHTML='Overweight'
         result.style.color='brown'


       }


    
   
 }

weighth.addEventListener('input' , calculate)
height.addEventListener('input', calculate)