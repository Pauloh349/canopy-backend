export const testAPI = async () => {
  const health = await fetch(`${process.env.BASE_URL}/api/v1/health`);
  const data = await health.json();
  return {
    data: data,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  };
};
