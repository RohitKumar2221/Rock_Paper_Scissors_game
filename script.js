function getcomputerchoice(){
    let num = Math.floor(Math.random()*3)
    if(num==0){
        return "rock"
    }else if(num==1){
        return "paper"
    }else{
        return "scissors"
}
}
function getHumanchoice(){
    let input=prompt("choose one / rock / paper/ scissors")
    if(input=="rock"){
        return "rock"
    }else if(input=="paper"){
        return "paper"
    }else if(input=="scissors"){
        return "scissors"
    }else{
        return "enter a valid "
    }

}
console.log(getHumanchoice());




