let userscore=0
let compscore=0
const choices=document.querySelectorAll(".choice")
const msg=document.querySelector(".msg")
const you=document.querySelector("#you")
const comp=document.querySelector("#comp")
const reset=document.querySelector("#reset-btn")

const gencomputerchoice=()=>{
    const options=["stone","paper","scissor"]
    const random=Math.floor(Math.random()*3)
    return options[random]
}
 
const drawgame=()=>{
    console.log("match was draw")
    msg.innerText="Match Draw! 😒"
    msg.style.backgroundColor="#0fa3b1"
}
const showwinner = (userwin)=>{
    if(userwin){
        console.log("you win! ")
        msg.innerText="You Win! 😃"
        msg.style.backgroundColor="green"
        userscore++;
        you.innerText=userscore
    }
    else{
        console.log("you lose")
        msg.innerText="Computer Win 😓"
        msg.style.backgroundColor="red"
        compscore++
        comp.innerText=compscore
    }

}

const playgame=(userchoice)=>{
    console.log("userchoice",userchoice)
    // generatecompute choice
    const compchoice=gencomputerchoice()
    console.log("compchoice",compchoice)
    if(userchoice===compchoice){
        drawgame()
        
    }
    else{
        let userwin = true
        if(userchoice==="rock"){
            userwin = compchoice === "paper"?false:true
        }
        else if(userchoice === "paper"){
            userwin = compchoice ==="scissor"?false:true
        }
        else{
            userwin = compchoice ==="rock"?false:true
        }
        showwinner(userwin)
    }

    
}
choices.forEach((choice)=>{
    // console.log(choice)
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id")
        playgame(userchoice)
        // console.log("choice was clicked",userchoice)

    })
})

reset.addEventListener("click",function(){
    you.innerText=0
    comp.innerText=0
})