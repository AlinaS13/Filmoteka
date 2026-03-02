import axios from 'axios'
import { API_CONFIG } from '../constants/config'

export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  params: {
    api_key: API_CONFIG.API_KEY,
  },
})

apiClient.interceptors.response.use(
  response => response,
  error => {
    console.log('API ERROR:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)
