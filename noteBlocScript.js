const textArea = document.getElementById("paragraph")
textArea.value = localStorage.getItem("paragraphText")

function saveText(){
    localStorage.setItem("paragraphText", textArea.value)
}

function clearText(){
    textArea.value = ""
}