import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../../api/axiosInstance", () => ({
  default: {
    post: vi.fn(),
  },
}));

import axiosInstance from "../../api/axiosInstance";
import { postRegister } from "../../api/register";

describe("postRegister", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debe enviar POST a /register con el body y role C agregado", async () => {
    const input = {
      firstName: "Ximena",
      middleName: "María",
      lastName1: "Marín",
      lastName2: "Sánchez",
      documentId: "12345678",
      birthDate: "2000-01-01",
      phone: "88889999",
      address: "San José",
      password: "miPass123",
    };

    const expectedBody = { ...input, role: "C" };

    const mockData = { success: true, userId: 1 };
    axiosInstance.post.mockResolvedValueOnce({ data: mockData });

    const result = await postRegister({ ...input });

    expect(axiosInstance.post).toHaveBeenCalledWith("/register", expectedBody);
    expect(result).toEqual(mockData);
  });

  it("debe agregar role C aunque ya venga otro role en el body", async () => {
    const input = {
      firstName: "Ximena",
      role: "A",
      password: "pass123",
    };

    const expectedBody = { ...input, role: "C" };

    const mockData = { success: true };
    axiosInstance.post.mockResolvedValueOnce({ data: mockData });

    const result = await postRegister({ ...input });

    expect(axiosInstance.post).toHaveBeenCalledWith("/register", expectedBody);
    expect(result).toEqual(mockData);
  });

  it("debe lanzar error si falla la solicitud POST", async () => {
    const input = {
      firstName: "Ximena",
      password: "pass123",
    };

    const error = new Error("Error de red");
    axiosInstance.post.mockRejectedValueOnce(error);

    await expect(postRegister(input)).rejects.toThrow("Error de red");

    expect(axiosInstance.post).toHaveBeenCalledWith("/register", {
      ...input,
      role: "C",
    });
  });
});
