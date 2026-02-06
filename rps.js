
let result = ''
let final = ''
let wins = 0
let loses = 0
let ties = 0
document.querySelectorAll('button').forEach(button=>{
    button.addEventListener('click',()=>{
        let computerMove = Math.random()
        if(computerMove>0 && computerMove<1/3) {
            result = 'Rock'
        } else if(computerMove>1/3 && computerMove<2/3) {
            result = 'Paper'
        } else if (computerMove<1 && computerMove>2/3) {
            result = 'Scissors'
        }
        const value = button.innerHTML
        if(value === 'Rock' && result === 'Rock') {
            final = `You choose ${value} Computer choose ${result} Tie!`
            ties+=1
        } else if (value === 'Rock' && result === 'Scissors') {
            final = `you choose ${value} Computer choose ${result} Win`
             wins+=1
        } else if (value === 'Rock' && result === 'Paper') {
            final = `you choose ${value} Computer choose ${result} lose`
            loses+=1
        } 
           else if(value === 'Paper' && result === 'Rock') {
            final = `You choose ${value} Computer choose ${result} Win`
            wins+=1
        } else if (value === 'Paper' && result === 'Scissors') {
            final = `you choose ${value} Computer choose ${result} lose`
            loses+=1
        } else if (value === 'Paper' && result === 'Paper') {
            final = `you choose ${value} Computer choose ${result} tie`
            ties+=1
        }  else if(value === 'Scissors' && result === 'Rock') {
            final = `You choose ${value} Computer choose ${result} Lose`
            loses+=1
        } else if (value === 'Scissors' && result === 'Scissors') {
            final = `you choose ${value} Computer choose ${result} Tie`
            ties+=1
        } else if (value === 'Scissors' && result === 'Paper') {
            final = `you choose ${value} Computer choose ${result} win`
            wins+=1
        } 
        document.querySelector('.result').innerHTML = final
        document.querySelector('.score').innerHTML = `wins:${wins},Losses:${loses},ties:${ties}`
    })
})