import axios from "axios"
const LogUser = async(id:any)=>{
    try{
        const get = await axios.get(`/users/${id}`)
        const getData = get.data.order;
        return getData
    }catch(err : any){
        console.log(err.status)
    }
}
export default LogUser