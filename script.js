let btn = document.querySelector(".btn")
let input = document.querySelector(".input")
let select1 = document.querySelector(".select1")
let select2 = document.querySelector(".select2")
let natija = document.querySelector(".result")

btn.addEventListener("click", ()=>{
    let pul = input.value;
    let s1 = select1.value;
    let s2 =  select2.value;
    console.log(s1, s2, pul);
    if(s1 == "uzs" && s2 == "usd"){
        natija.innerHTML = (pul * 0.000079).toFixed(2)
    }else if(s1 == "uzs" && s2 == "rub"){
        natija.innerHTML = (pul * 0.0063).toFixed(2)
    }else if(s1 == "usd" && s2 == "uzs"){
        natija.innerHTML = (pul * 12726.34).toFixed(2)
    }else if(s1 == "usd" && s2 == "rub"){
        natija.innerHTML = (pul * 80.10).toFixed(2)
    }else if(s1 == "rub" && s2 == "usd"){
        natija.innerHTML = (pul * 0.012).toFixed(2)
    }else if(s1 == "rub" && s2 == "uzs"){
        natija.innerHTML = (pul * 158.88).toFixed(2)
    }else if( s1 == "eur" && s2 == "uzs"){
        natija.innerHTML = (pul * 14728.00).toFixed(2)
    }else if( s1 == "eur" && s2 == "usd"){
        natija.innerHTML = (pul * 1.15).toFixed(2)
    }else if( s1 == "eur" && s2 == "rub"){
        natija.innerHTML = (pul * 9.43).toFixed(2)
    }else if(s1 == "uzs" && s2 == "eur"){
        natija.innerHTML = (pul * 0.000068).toFixed(2)
    }else if(s1 == "rub" && s2 == "eur"){
        natija.innerHTML = (pul * 0.011).toFixed(2)
    }else if(s1 == "usd" && s2 == "eur"){
        natija.innerHTML = (pul * 0.87).toFixed(2)
    }
})