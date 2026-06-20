export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('ru-RU');
};

export const formatNumber = (number: number) => {
  return number.toFixed(4);
}