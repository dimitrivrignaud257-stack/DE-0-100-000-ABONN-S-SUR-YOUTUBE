const CODE = "FORMAYT100K98";

const modal = document.getElementById("modal");

document.getElementById("openModal").onclick = () =>{
modal.style.display = "flex";
};

document.getElementById("openModal2").onclick = () =>{
modal.style.display = "flex";
};

window.onclick = (e)=>{
if(e.target === modal){
modal.style.display = "none";
}
};

document.getElementById("validateBtn").onclick = ()=>{

const code = document.getElementById("codeInput").value;

if(code === CODE){

modal.style.display = "none";

document.getElementById("success").style.display = "flex";

setTimeout(()=>{

const link = document.createElement("a");

link.href = "FORMATION EXPERTE YOUTUBE.pdf";

link.download = "";

document.body.appendChild(link);

link.click();

document.body.removeChild(link);

},3000);

}else{

document.getElementById("error").innerText =
"Code incorrect.";

}

};