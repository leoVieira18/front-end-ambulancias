import axios from "axios";

const instance = axios.create({
    baseURL: '/regulador//',
    headers: {
        'Access-Control-Allow-Origin': '*'
    }
});

// instance.defaults.headers.common['SOMETHING'] = 'SOMETHING'

export default instance;
