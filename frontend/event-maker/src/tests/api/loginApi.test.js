import { describe, it, expect, vi, beforeEach } from "vitest";
import { postLogin } from "../../api/login";

vi.mock("../../api/axiosInstance", () => {
  return {
    default: {
      post: vi.fn()
    }
  };
});

// Luego de mockear, puedes importar la instancia
import axiosInstance from "../../api/axiosInstance";

describe("postLogin", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debe hacer una solicitud POST a /login con email y password", async () => {
    const mockData = { token: "abc123", user: { name: "Ximena" } };
    axiosInstance.post.mockResolvedValueOnce({ data: mockData });

    const result = await postLogin("correo@prueba.com", "123456");

    expect(axiosInstance.post).toHaveBeenCalledWith("/login", {
      email: "correo@prueba.com",
      password: "123456"
    });

    expect(result).toEqual(mockData);
  });

  it("debe lanzar un error si la solicitud falla", async () => {
    const error = new Error("Credenciales inválidas");
    axiosInstance.post.mockRejectedValueOnce(error);

    await expect(postLogin("correo@prueba.com", "wrongpass")).rejects.toThrow("Credenciales inválidas");
  });
});
