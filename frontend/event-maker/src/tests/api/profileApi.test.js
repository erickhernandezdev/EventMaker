import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock de axiosInstance antes de importar funciones
vi.mock("../../api/axiosInstance", () => {
  return {
    default: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn()
    }
  };
});

import axiosInstance from "../../api/axiosInstance";
import {
  getProfile,
  deactivateProfile,
  changePassword,
  updateUserInf
} from "../../api/profile";

describe("API perfil de usuario", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getProfile: debe hacer GET a /profile", async () => {
    const mockData = { id: 1, name: "Ximena" };
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await getProfile();

    expect(axiosInstance.get).toHaveBeenCalledWith("/profile");
    expect(result).toEqual(mockData);
  });

  it("deactivateProfile: debe hacer POST a /profile/deactivate con contraseña", async () => {
    const password = "miPassword123";
    const mockData = { success: true };
    axiosInstance.post.mockResolvedValueOnce({ data: mockData });

    const result = await deactivateProfile(password);

    expect(axiosInstance.post).toHaveBeenCalledWith("/profile/deactivate", { password });
    expect(result).toEqual(mockData);
  });

  it("changePassword: debe hacer PUT a /profile/change_password", async () => {
    const currentPassword = "oldPass";
    const newPassword = "newPass";
    const mockData = { message: "Contraseña cambiada" };
    axiosInstance.put.mockResolvedValueOnce({ data: mockData });

    const result = await changePassword(currentPassword, newPassword);

    expect(axiosInstance.put).toHaveBeenCalledWith("/profile/change_password", {
      currentPassword,
      newPassword
    });
    expect(result).toEqual(mockData);
  });

  it("updateUserInf: debe hacer PUT a /profile/modify con los datos del usuario", async () => {
    const userData = {
      firstName: "Ximena",
      middleName: "María",
      lastName1: "Marín",
      lastName2: "Sánchez",
      documentId: "12345678",
      birthDate: "2000-01-01",
      phone: "88889999",
      address: "San José"
    };
    const mockData = { success: true };
    axiosInstance.put.mockResolvedValueOnce({ data: mockData });

    const result = await updateUserInf(userData);

    expect(axiosInstance.put).toHaveBeenCalledWith("/profile/modify", userData);
    expect(result).toEqual(mockData);
  });
});
