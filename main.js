import { Getuser, PostUser, EditUser, DeletUser } from "./api.js"

let add = document.querySelector(".add")
let dialog = document.querySelector(".dialog")
let addForm = document.querySelector(".addForm")
let box = document.querySelector(".box")
let close = document.querySelector(".close")
let submit = document.querySelector(".submit")
let idx = null



addForm.onsubmit = (event) => {
    event.preventDefault()
    let obj = {
        name: addForm["name"].value,
        avatar: addForm["avatar"].value
    }

    if (submit.innerHTML == "Edit") {
        EditUser(idx,obj)
        submit.innerHTML = "Add"
        idx = null
    } else {
        PostUser(obj)
    }
    addForm.reset()
}




add.onclick = () => {
    dialog.show()
}
close.onclick = () => {
    dialog.close()
}

function filt(el) {
    idx = el.id
    submit.innerHTML = "Edit"
    addForm["name"].value = el.name
    addForm["avatar"].value = el.avatar
}




function Showuser(data) {
    box.innerHTML = ""
    data.forEach(el => {



        let name = document.createElement("h1")
        let avatar = document.createElement("img")
        let kuti = document.createElement("div")
        let btnDelet = document.createElement("button")
        let btnEdit = document.createElement("button")
        avatar.src = el.avatar
        name.innerHTML = el.name
        btnDelet.innerHTML = "Delet"
        btnEdit.innerHTML = "Edit"



        avatar.classList = "img"
        kuti.classList = "kuti"

        btnDelet.onclick = () => {
            DeletUser(el.id)
        }
        btnEdit.onclick = () => {
            filt(el)
            dialog.show()
        }

        kuti.append(avatar, name, btnDelet, btnEdit)
        box.append(kuti)

    });
}


export { Showuser, idx }