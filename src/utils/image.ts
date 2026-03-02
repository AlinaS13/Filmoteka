import { API_CONFIG } from '../constants/config'

export const getImageUrl = (path: string | null) => {
  if (!path) return 'https://via.placeholder.com/500x750'
  return `${API_CONFIG.IMAGE_BASE_URL}${path}`
}
