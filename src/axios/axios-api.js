import axios from "axios";

const instance = axios.create({
    baseURL: 'https://dev2.smsrio.org/ambulancias/api/',
    headers: {
        'Access-Control-Allow-Origin': '*'
    }
});

// instance.defaults.headers.common['SOMETHING'] = 'SOMETHING'

export default instance;
