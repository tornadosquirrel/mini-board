const BASE_URL = "http://localhost:3000/posts";

export async function getPosts() {
  const response = await fetch(BASE_URL);
  const data = await response.json();

  return data;
}

export async function createPost(newPost) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newPost)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

export async function updatePost(id, edited) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(edited)
  });

  return response.ok;
}

export async function removePost(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });

  return response.ok;
}