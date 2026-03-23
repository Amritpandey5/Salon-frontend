import API  from "../api/axios";

const date = new Date().toISOString().split("T")[0];
console.log(date);

export const getBookedSlots = async () =>{
    const response = await API.get('/bookings/slots?date='+date)
    return response.data
}