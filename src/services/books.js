import axios from "axios";

const BASE_URL =
  "https://us-central1-summaristt.cloudfunctions.net";

export async function getBooks(status) {
  const response = await axios.get(`${BASE_URL}/getBooks`, {
    params: { status },
  });

  return response.data;
}

export async function getBook(id) {
  const response = await axios.get(`${BASE_URL}/getBook`, {
    params: { id },
  });

  return response.data;
}

export async function searchBooks(search) {
  const response = await axios.get(
    `${BASE_URL}/getBooksByAuthorOrTitle`,
    {
      params: { search },
    }
  );

  return response.data;
}