import API from "../api/axios";

export const getStylist = async () =>{
    const response = await API.get('/stylists');
    return response.data;
}