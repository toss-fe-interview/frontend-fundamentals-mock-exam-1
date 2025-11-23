import { SavingsProduct } from 'models';
import { http } from 'tosslib';

const API_PATH = '/api/savings-products';

type Response = SavingsProduct[];

export const getSavingsProducts = async () => {
  const response = await http.get<Response>(API_PATH);
  return response;
};

getSavingsProducts.apiPath = API_PATH;
