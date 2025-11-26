export interface Product {
  id: string;
  name: string;
  price: string;
}

export interface User {
  token: string;
}

export interface LoginResponse {
  token: string;
}

export interface LoginError {
  error: string;
}
