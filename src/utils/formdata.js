import moment from "moment";

export function buildFormData(formData, data, parentKey) {
    if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File)) {
        Object.keys(data).forEach(key => {
            buildFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
        });
    } else {
        const value = data == null ? '' : data;

        formData.append(parentKey, value);
    }
}

export function jsonToFormData(data) {
    const formData = new FormData();

    buildFormData(formData, data);

    return formData;
}

export function formatToAmericanDate(brDate, format = 'date') { //date or datetime

    if(!brDate) return ""
    if(format == 'date') {
        brDate = moment(brDate, 'DD/MM/YYYY');
        brDate = brDate.format('YYYY-MM-DD')  
    } else {
        brDate = moment(brDate, 'DD/MM/YYYY HH:mm:ss');
        brDate = brDate.format('YYYY-MM-DD HH:mm:ss')   
    }
    return brDate
}

export function formatToBrazilianDate(brDate, format = 'date') { //date or datetime
    if(!brDate) return ""
    if(format == 'date') {
        brDate = moment(brDate, 'YYYY-MM-DD');
        brDate = brDate.format('DD/MM/YYYY')  
    } else {
        brDate = moment(brDate, 'YYYY-MM-DD HH:mm:ss');
        brDate = brDate.format('DD/MM/YYYY HH:mm:ss')   
    }
    return brDate
}

export const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
});