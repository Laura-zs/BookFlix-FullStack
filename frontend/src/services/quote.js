import api from "./api";

export async function getQuote() {
  try {
    const response = await api.get("/quote");

    return response.data;
  } catch (error) {
    console.log(error);

    return {
      content:
        "A leitura é para a mente o que o exercício é para o corpo.",
      author: "Joseph Addison",
    };
  }
}