import axios from "axios";

export async function getQuote(req, res) {
  try {
    const response = await axios.get(
      "https://zenquotes.io/api/random"
    );

    res.json({
      content: response.data[0].q,
      author: response.data[0].a,
    });

  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      error: "Erro ao buscar frase"
    });
  }
}