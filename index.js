// lets grab the 
var colorlists=['red', 'yellow', 'blue', 'green']
var level=0;
var isstarted=false;
var colorsclick=[]
var colorchoos=[]

// lets define the click on colors

$(document).keypress(
()=> {
    stepsequence();
    
    isstarted=true;
}
)

function stepsequence(){
   colorsclick=[];
   level++;
   $('#level').text("gameLevel: "+ level)
   var randomnum=Math.floor(Math.random()*4)
   var randomcolor=colorlists[randomnum]
   colorchoos.push(randomcolor)
   $('#'+randomcolor).fadeIn(500).fadeOut(500).fadeIn(500)
}

$("button").click(function(){
var colors= $(this).attr("id")
colorsclick.push(colors)
checkresults(colorsclick.length-1);

})

function checkresults(i){
      
      if (colorsclick[i]===colorchoos[i]){
          if(colorchoos.length===colorsclick.length){
            setTimeout(stepsequence(),1000)
          }

      }else{
        $("h2").text("Game is over, please press any key to start")
        gameover()
      }

}

function gameover(){
    level=0;
    isstarted=false;
    colorchoos=[];
    colorsclick=[];
    
}




