import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock axiosInstance antes de todo
vi.mock("../../api/axiosInstance", () => {
  return {
    default: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn()
    }
  };
});

// Ahora que ya está mockeado, importamos el módulo y axiosInstance
import axiosInstance from "../../api/axiosInstance";
import {
  getAllModelosEquipo,
  insertModeloEquipo,
  updateModeloEquipo,
  deleteModeloEquipo,
  buscarModelos,
  filtrarModelosEquipo
} from "../../api/modelosEquipo";

describe("API modelosEquipo", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllModelosEquipo: debe hacer GET a /modelosEquipo", async () => {
    const mockData = [{ id: 1, nombre: "Modelo X" }];
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await getAllModelosEquipo();

    expect(axiosInstance.get).toHaveBeenCalledWith("/modelosEquipo");
    expect(result).toEqual(mockData);
  });

  it("insertModeloEquipo: debe hacer POST a /modelosEquipo", async () => {
    const input = { nombre: "Nuevo Modelo" };
    const mockData = { id: 2, ...input };
    axiosInstance.post.mockResolvedValueOnce({ data: mockData });

    const result = await insertModeloEquipo(input);

    expect(axiosInstance.post).toHaveBeenCalledWith("/modelosEquipo", input);
    expect(result).toEqual(mockData);
  });

  it("updateModeloEquipo: debe hacer PUT a /modelosEquipo/:id", async () => {
    const id = 3;
    const nuevosDatos = { nombre: "Modelo actualizado" };
    const mockData = { id, ...nuevosDatos };
    axiosInstance.put.mockResolvedValueOnce({ data: mockData });

    const result = await updateModeloEquipo(id, nuevosDatos);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/modelosEquipo/${id}`, nuevosDatos);
    expect(result).toEqual(mockData);
  });

  it("deleteModeloEquipo: debe hacer DELETE a /modelosEquipo/:id", async () => {
    const id = 4;
    const mockData = { success: true };
    axiosInstance.delete.mockResolvedValueOnce({ data: mockData });

    const result = await deleteModeloEquipo(id);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/modelosEquipo/${id}`);
    expect(result).toEqual(mockData);
  });

  it("buscarModelos: debe hacer GET a /modelosEquipo/search?q=query", async () => {
    const q = "X";
    const mockData = [{ id: 5, nombre: "Modelo X" }];
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await buscarModelos(q);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/modelosEquipo/search?q=${encodeURIComponent(q)}`);
    expect(result).toEqual(mockData);
  });

  it("filtrarModelosEquipo: debe hacer GET a /modelosEquipo/filter?status=status", async () => {
    const status = "activo";
    const mockData = [{ id: 6, nombre: "Modelo activo" }];
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await filtrarModelosEquipo(status);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/modelosEquipo/filter?status=${encodeURIComponent(status)}`);
    expect(result).toEqual(mockData);
  });
});
