
let qrGenerator = () => {
    let inputVal = document.querySelector("input").value;
 if(inputVal){
       let url= `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputVal}`;
    let img = document.querySelector("img");
     img.src = url;
     document.querySelector(".container").style.height = "55%";
     img.classList.add("generated-img");
 }else{
    alert("Please write some text or URL inside input box");
 }
}

document.querySelector("button").addEventListener("click", qrGenerator);

document.addEventListener("keydown", (e) => {
     if(e.key === "Enter"){
        qrGenerator();
     }
})