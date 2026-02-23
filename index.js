
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase,
         ref,
         push,
         onValue,
         remove
                    } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

const firebaseConfig = {
    databaseURL: "https://links-tracker-app-aa58d-default-rtdb.firebaseio.com/"
  };

const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const referenceInDB = ref(database, "Links")


// brave://extensions/
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")


function renderLinks(links){
    let listItems = ""
    for(let i = 0; i<links.length; i++){

        const key = links[i][0]
        const link = links[i][1]
        listItems += `
                        <li>
                            <a target = '_blank' href = '${link}'>   
                                ${link}
                            </a>
                            <button class="del-btn" data-key="${key}">${"Remove"}</button>
                        </li>
                    `
    }
    ulEl.innerHTML = listItems
}


ulEl.addEventListener("click", function(e){
 
     if(e.target.classList.contains("del-btn")){

        const key = e.target.getAttribute("data-key")

        const exactLocation = ref(database, `Links/${key}`)

        remove(exactLocation)
    }

})

inputBtn.addEventListener("click", function(){

    // Push the value "www.awesomelead.com" to myArray when the input button is clicked
    if(inputEl.value.trim() === "") return
    push(referenceInDB, inputEl.value)
    inputEl.value =""   
})

deleteBtn.addEventListener("dblclick", function(){
    remove(referenceInDB)
    ulEl.innerHTML = ""
})

onValue(referenceInDB, function(snapshot){

    const snapshotDoesExist = snapshot.exists()
    if(snapshotDoesExist){
        const shapshotValues = snapshot.val()
        // Challenge: Create a const called 'leads' which is an array containing the values inside of the snapshotValues object using Object.values(snapshotvalues)
        const links = Object.entries(shapshotValues)
        renderLinks(links)
    }
    else{
        ulEl.innerHTML = " "
    }

})