function calcZugi(num) {
    let pCeil = Math.ceil(num);
    
    if (pCeil % 2 === 0) { 
        console.log(pCeil);
    } else { 
        console.log(pCeil + 1);
    }
}

calcZugi(4.5);