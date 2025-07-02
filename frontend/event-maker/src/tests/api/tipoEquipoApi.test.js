import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";

import {
  deleteEquiposTipo,
  buscarEquiposTipo,
  filtrarEquiposTipo,
  insertEquiposTipo,
  updateEquiposTipo,
} from "../../api/tipoEquipo";

// Mock del módulo axiosInstance
vi.mock("../../api/axiosInstance");

describe("tipoEquipo", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deleteEquiposTipo realiza una solicitud DELETE con el ID correcto", async () => {
    const id = "456";
    const mockResponse = { data: { success: true } };
    axiosInstance.delete.mockResolvedValue(mockResponse);

    const result = await deleteEquiposTipo(id);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/tipoEquipo/${id}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarEquiposTipo realiza una solicitud GET con la query correcta", async () => {
    const query = "Router";
    const mockResponse = { data: [{ id: 1, nombre: "Router" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await buscarEquiposTipo(query);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/tipoEquipo/search?q=${encodeURIComponent(query)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("filtrarEquiposTipo realiza una solicitud GET con el filtro correcto", async () => {
    const filtro = "A";
    const mockResponse = { data: [{ id: 2, nombre: "Switch", estado: "A" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await filtrarEquiposTipo(filtro);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/tipoEquipo/filter?status=${encodeURIComponent(filtro)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarEquiposTipo lanza un error si axiosInstance falla", async () => {
    const query = "no-existe";
    axiosInstance.get.mockRejectedValue(new Error("fallo"));

    await expect(() => buscarEquiposTipo(query)).rejects.toThrow("fallo");
  });

  it("filtrarEquiposTipo lanza un error si axiosInstance falla", async () => {
    const filtro = "I";
    axiosInstance.get.mockRejectedValue(new Error("fallo al filtrar"));

    await expect(() => filtrarEquiposTipo(filtro)).rejects.toThrow("fallo al filtrar");
  });

  // NUEVAS PRUEBAS AÑADIDAS
  it("insertEquiposTipo realiza un POST a /tipoEquipo con los datos correctos", async () => {
    const mockData = { NOMBRE: "Nuevo equipo" };
    const mockResponse = { data: { success: true } };
    axiosInstance.post.mockResolvedValueOnce(mockResponse);

    const result = await insertEquiposTipo(mockData);

    expect(axiosInstance.post).toHaveBeenCalledWith('/tipoEquipo', mockData);
    expect(result).toEqual(mockResponse.data);
  });

  it("updateEquiposTipo realiza un PUT a /tipoEquipo/:id con los datos correctos", async () => {
    const id = "123";
    const updatedData = { NOMBRE: "Actualizado" };
    const mockResponse = { data: { updated: true } };
    axiosInstance.put.mockResolvedValueOnce(mockResponse);

    const result = await updateEquiposTipo(id, updatedData);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/tipoEquipo/${id}`, updatedData);
    expect(result).toEqual(mockResponse.data);
  });
});
