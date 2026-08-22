/*import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; */

let vocabulary = [];

const addBtn= document.getElementById("addBtn");

addBtn.addEventListener("click", function() {


const word=document.getElementById("wordInput").value;
const meaning=document.getElementById("meanInput").value;
const sentence=document.getElementById("example").value;



if (word && meaning &&sentence ) {
    vocabulary.push({english: word, turkish: meaning ,example: sentence});
    document.getElementById("wordInput").value=""
    document.getElementById("meanInput").value=""
    document.getElementById("example").value=""
    console.log("Başarıyla eklendi!", vocabulary);
    renderList()
    

}

}


)


function renderList(){
    const listElement=document.getElementById("vocabList");
    listElement.innerHTML=""
  for(let item of vocabulary){
    const li= document.createElement("li");
    li.innerHTML = `
    <strong>${item.english}</strong>: ${item.turkish}
    <br> <small><em>${item.example}</em></small>`;
    listElement.appendChild(li);
  }  

}
