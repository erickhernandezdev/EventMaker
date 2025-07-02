// frontend/event-maker/src/tests/api/adminApi.test.js
import { describe, it, expect, vi, beforeEach } from "vitest";

// Mocks con implementación definida:
vi.mock("../../api/axiosInstance.js", () => {
  return {
    default: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn(),
    }
  };
});

// Importación después del mock
import axiosInstance from "../../api/axiosInstance.js";
import {
  getAllAdmins,
  insertAdmin,
  updateAdmin,
  deleteAdmin,
  buscarAdministradores,
  filtrarAdministradores,
} from "../../api/administradores.js";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("API Admin Functions", () => {
  it("getAllAdmins debe obtener todos los administradores", async () => {
    const mockAdmins = [{ id: 1, nombre: "Admin Test" }];
    axiosInstance.get.mockResolvedValue({ data: mockAdmins });

    const result = await getAllAdmins();
    expect(axiosInstance.get).toHaveBeenCalledWith("/administradores");
    expect(result).toEqual(mockAdmins);
  });

  it("insertAdmin debe enviar datos y retornar la respuesta", async () => {
    const datos = { nombre: "Nuevo Admin" };
    const responseMock = { message: "Insertado" };
    axiosInstance.post.mockResolvedValue({ data: responseMock });

    const result = await insertAdmin(datos);
    expect(axiosInstance.post).toHaveBeenCalledWith("/administradores", datos);
    expect(result).toEqual(responseMock);
  });

  it("updateAdmin debe actualizar un admin por id", async () => {
    const id = 123;
    const nuevosDatos = { nombre: "Actualizado" };
    const responseMock = { message: "Actualizado" };
    axiosInstance.put.mockResolvedValue({ data: responseMock });

    const result = await updateAdmin(id, nuevosDatos);
    expect(axiosInstance.put).toHaveBeenCalledWith(`/administradores/${id}`, nuevosDatos);
    expect(result).toEqual(responseMock);
  });

  it("deleteAdmin debe eliminar un admin por id", async () => {
    const id = 456;
    const responseMock = { message: "Eliminado" };
    axiosInstance.delete.mockResolvedValue({ data: responseMock });

    const result = await deleteAdmin(id);
    expect(axiosInstance.delete).toHaveBeenCalledWith(`/administradores/${id}`);
    expect(result).toEqual(responseMock);
  });

  it("buscarAdministradores debe hacer la búsqueda correctamente", async () => {
    const query = "admin";
    const responseMock = [{ id: 1, nombre: "Admin" }];
    axiosInstance.get.mockResolvedValue({ data: responseMock });

    const result = await buscarAdministradores(query);
    expect(axiosInstance.get).toHaveBeenCalledWith(`/administradores/search?q=${encodeURIComponent(query)}`);
    expect(result).toEqual(responseMock);
  });

  it("filtrarAdministradores debe aplicar filtro correctamente", async () => {
    const filtro = "A";
    const responseMock = [{ id: 2, estado: "A" }];
    axiosInstance.get.mockResolvedValue({ data: responseMock });

    const result = await filtrarAdministradores(filtro);
    expect(axiosInstance.get).toHaveBeenCalledWith(`/administradores/filter?status=${encodeURIComponent(filtro)}`);
    expect(result).toEqual(responseMock);
  });

  it("buscarAdministradores lanza error si axios falla", async () => {
    const error = new Error("Fallo búsqueda");
    axiosInstance.get.mockRejectedValue(error);

    await expect(buscarAdministradores("admin")).rejects.toThrow("Fallo búsqueda");
  });

  it("filtrarAdministradores lanza error si axios falla", async () => {
    const error = new Error("Fallo filtro");
    axiosInstance.get.mockRejectedValue(error);

    await expect(filtrarAdministradores("A")).rejects.toThrow("Fallo filtro");
  });
});
