import { api, deleteApi } from "./client";
//meters api должен быьь частью meters модели - в entites/meters/api, но для теста пойдет

export const fetchMeters = (limit: number, offset: number) => {
  return api.get('/meters/', {
    params: { limit, offset },
  });
};

export const deleteMeter = (id: string) => {
  return deleteApi.delete(`/${id}/`,)
}

