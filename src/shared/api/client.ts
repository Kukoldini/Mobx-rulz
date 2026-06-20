import axios from 'axios';
import qs from 'qs';

//по хорошему это нужно вынести в .env и сделать сериализатор, но для теста пойдет
export const api = axios.create({
  baseURL: 'https://showroom.eis24.me/c300/api/v4/test',
  paramsSerializer: params =>
    qs.stringify(params, {
      arrayFormat: 'repeat',
    }),
});

export const deleteApi = axios.create({
  baseURL: 'http://showroom.eis24.me/c300/api/v4/test/meters',
  paramsSerializer: params =>
    qs.stringify(params, {
      arrayFormat: 'repeat',
    }),
});