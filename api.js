import { Showuser } from "./main.js";



let api = "https://6993274e8f29113acd4028d6.mockapi.io/api/add"


async function Getuser() {
    try {
        const response = await axios.get(api);
        Showuser(response.data);
    } catch (error) {
        console.error(error);

    }
}
async function PostUser(obj) {
    try {
        await axios.post(api, obj)
        Getuser()
    } catch (error) {
        console.log(error);
    }
}
async function EditUser(id,obj) {
    try {
        await axios.put(`${api}/${id}`, obj)
        Getuser()
    } catch (error) {
        console.log(error);
    }
}
async function DeletUser(id) {
    try {
        await axios.delete(`${api}/${id}`)
        Getuser()
    } catch (error) {
        console.error(error);
    }
}
Getuser()


export { Getuser, PostUser, EditUser, DeletUser }