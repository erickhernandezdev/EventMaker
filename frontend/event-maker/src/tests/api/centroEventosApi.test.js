// frontend/event-maker/src/tests/api/centroEventosApi.test.js
import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";
import {
  deleteCentro,
  buscarCentros,
  filtrarCentros,
} from "../../api/centroEventos";

// Mock explícito de axiosInstance con métodos mockeables
vi.mock("../../api/axiosInstance", () => ({
  default: {
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("API Centros Functions", () => {
  it("deleteCentro debe eliminar un centro por ID", async () => {
    const id = 123;
    const mockResponse = { message: "Centro eliminado" };
    axiosInstance.delete.mockResolvedValue({ data: mockResponse });

    const result = await deleteCentro(id);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/centros/${id}`);
    expect(result).toEqual(mockResponse);
  });

  it("buscarCentros debe hacer la búsqueda correctamente", async () => {
    const query = "centro";
    const mockResponse = [{ id: 1, nombre: "Centro de eventos" }];
    axiosInstance.get.mockResolvedValue({ data: mockResponse });

    const result = await buscarCentros(query);

    expect(axiosInstance.get).toHaveBeenCalledWith(
      `/centros/search?q=${encodeURIComponent(query)}`
    );
    expect(result).toEqual(mockResponse);
  });

  it("filtrarCentros debe aplicar filtro correctamente", async () => {
    const filtro = "A";
    const mockResponse = [{ id: 2, estado: "A" }];
    axiosInstance.get.mockResolvedValue({ data: mockResponse });

    const result = await filtrarCentros(filtro);

    expect(axiosInstance.get).toHaveBeenCalledWith(
      `/centros/filter?status=${encodeURIComponent(filtro)}`
    );
    expect(result).toEqual(mockResponse);
  });

  it("buscarCentros lanza error si axios falla", async () => {
    const error = new Error("Fallo búsqueda");
    axiosInstance.get.mockRejectedValue(error);

    await expect(buscarCentros("fallo")).rejects.toThrow("Fallo búsqueda");
  });

  it("filtrarCentros lanza error si axios falla", async () => {
    const error = new Error("Fallo filtro");
    axiosInstance.get.mockRejectedValue(error);

    await expect(filtrarCentros("B")).rejects.toThrow("Fallo filtro");
  });
});
