export const BASE_URL = import.meta.env.BACKEND_URL || 'http://127.0.0.1:3000';
export const HOSTNAME = '127.0.0.1'
export const PORT = 3000;


export const CreateAPI = {
    pdf: `${BASE_URL}/create/pdf`
}

export const ParserAPI = {
    image: `${BASE_URL}/parser/image`,
    pdf: (page: number) => `${BASE_URL}/parser/pdf?page=${page}`
}