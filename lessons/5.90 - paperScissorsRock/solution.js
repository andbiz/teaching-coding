let u = "R";
let c;

let min = 1;
let max = 3;
let rnd = Math.floor(Math.random() * (max - min + 1) ) + min;

if (rnd === 1){
    c = 'R'
} else if (rnd === 2){
    c = 'P'
} else {
    c = 'S'
}

// Wow
let isLose = ((u === 'R') && (c === 'P')) ||
    ((u === 'P') && (c === 'S')) ||
    ((u === 'S') && (c === 'R'))

if (u === c) {
    console.log('Tie')
} else if (isLose) {
    console.log('Lose')
} else {
    console.log('Win')
}
