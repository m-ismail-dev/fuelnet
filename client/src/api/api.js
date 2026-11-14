const BASE_URL = "http://localhost:3000/api";

export async function register(name, phoneNumber, password) {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
      name,
      phoneNumber,
      password,
    }),
  });

  const user = response.json();

  return user;
}

export async function login(phoneNumber, password, remeberMe) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
      phoneNumber,
      password,
      remeberMe,
    }),
  });

  const user = response.json();

  return user;
}

export async function getMe() {
  const response = await fetch(`${BASE_URL}/auth/me`, {
    method: "GET",
    credentials: "include",
  });

  const user = response.json();

  return user;
}

export async function logout() {
  const response = await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    // credentials: "include",
  });

  const user = response.json();

  return user;
}
