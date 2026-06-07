import API from "../services/api";

export const uploadImage = async (file) => {
  const base64 = await convertToBase64(file);

  const { data } = await API.post("/upload", {
    data: base64,
  });

  return data.url;
};

const convertToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });