const BASE_URL = "http://localhost:3000/posts";

async function request(url, options) {
  const response = await fetch(url, options);

  if (response.status === 204) {
    return;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data
};


export async function getPosts() {
  return request(BASE_URL);
};

export async function createPost(newPost) {
  return request(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newPost)
  });
};

export async function updatePost(id, edited) {
  return request(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(edited)
  });
};

export async function removePost(id) {
  return request(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
};