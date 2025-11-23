import { http, isHttpError } from 'tosslib'
import { useQuery } from '@tanstack/react-query'
import type { SavingsProductType } from '@/types'

const getSavingsProductsApi = async () => {
  try {
    return await http.get<SavingsProductType[]>('/api/savings-products')
  } catch (e) {
    if (isHttpError(e)) {
      throw new Error(e.message)
    }
    throw e
  }
}

export const useSavingsProductsQuery = () => {
  return useQuery({
    queryKey: ['savings-products'],
    queryFn: getSavingsProductsApi,
  })
}