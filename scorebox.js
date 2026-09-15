let homeScore = Number(document.getElementById('home-score').textContent)
let guestScore = Number(document.getElementById('guess-score').textContent)
console.log(typeof homeScore)
homeScore=0
guestScore=0
console.log(homeScore)



let result=0
document.getElementById('home-score').textContent=0
document.getElementById('guess-score').textContent=0



function reset(){
  homeScore=0
  guestScore=0
  document.getElementById('home-score').textContent=homeScore
  document.getElementById('guess-score').textContent=guestScore

  
}

function homeAdd1(){
  homeScore+=1
  document.getElementById('home-score').textContent=homeScore
  
}

function homeAdd2(){
  homeScore+=2
  document.getElementById('home-score').textContent=homeScore
  
}

function homeAdd3(){
  homeScore+=3
  document.getElementById('home-score').textContent=homeScore
  
}

function addGuest1(){
  guestScore+=1
  document.getElementById('guess-score').textContent=guestScore

}

function addGuest2(){
  guestScore+=2
  document.getElementById('guess-score').textContent=guestScore

}

function addGuest3(){
  guestScore+=3
  document.getElementById('guess-score').textContent=guestScore

}


