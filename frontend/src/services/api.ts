import axios from 'axios';
//φτιαχνει εν δικο μας axios και ξερει την την αρχή της διεύθυνσης. Μετά γράφεις μόνο /players αντί για ολόκληρη τη διεύθυνση.
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' ,
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`
        }        return config
    })

    export default api