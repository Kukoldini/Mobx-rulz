import { api } from './client';

//тут join склеим в 1 запрос все 20 адресов
export const fetchAreas = (ids: string[]) => {
  return api.get('/areas/', {
    params: {
      id__in: ids,
    },
  });
};