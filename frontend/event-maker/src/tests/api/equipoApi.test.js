import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";

import {
  getAllEquipos,
  insertEquipo,
  updateEquipo,
  deleteEquipo,
  buscarEquipos,
  filtrarEquipos,
} from "../../api/equipo";

// Mock para axiosInstance
vi.mock("../../api/axiosInstance");

describe("API Equipos Functions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllEquipos debe obtener todos los equipos", async () => {
    const mockData = [{ id: 1, nombre: "Equipo 1" }];
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await getAllEquipos();

    expect(axiosInstance.get).toHaveBeenCalledWith("/equipos");
    expect(result).toEqual(mockData);
  });

  it("insertEquipo debe agregar un nuevo equipo", async () => {
    const newEquipo = { nombre: "Nuevo Equipo" };
    const mockResponse = { id: 2, nombre: "Nuevo Equipo" };
    axiosInstance.post.mockResolvedValue({ data: mockResponse });

    const result = await insertEquipo(newEquipo);

    expect(axiosInstance.post).toHaveBeenCalledWith("/equipos", newEquipo);
    expect(result).toEqual(mockResponse);
  });

  it("updateEquipo debe actualizar un equipo existente", async () => {
    const idEquipo = 3;
    const nuevosDatos = { nombre: "Equipo Actualizado" };
    const mockResponse = { id: idEquipo, nombre: "Equipo Actualizado" };
    axiosInstance.put.mockResolvedValue({ data: mockResponse });

    const result = await updateEquipo(idEquipo, nuevosDatos);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/equipos/${idEquipo}`, nuevosDatos);
    expect(result).toEqual(mockResponse);
  });

  it("deleteEquipo debe eliminar un equipo por ID", async () => {
    const idEquipo = 4;
    const mockResponse = { message: "Equipo eliminado" };
    axiosInstance.delete.mockResolvedValue({ data: mockResponse });

    const result = await deleteEquipo(idEquipo);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/equipos/${idEquipo}`);
    expect(result).toEqual(mockResponse);
  });

  it("buscarEquipos debe buscar equipos correctamente", async () => {
    const mockData = [{ id: 5, nombre: "Equipo buscado" }];
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await buscarEquipos("busqueda");

    expect(axiosInstance.get).toHaveBeenCalledWith("/equipos/search?q=busqueda");
    expect(result).toEqual(mockData);
  });

  it("buscarEquipos lanza error si axios falla", async () => {
    const error = new Error("Fallo búsqueda");
    axiosInstance.get.mockRejectedValue(error);

    await expect(buscarEquipos("error")).rejects.toThrow("Fallo búsqueda");
  });

  it("filtrarEquipos debe filtrar equipos correctamente", async () => {
    const mockData = [{ id: 6, status: "activo" }];
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await filtrarEquipos("activo");

    expect(axiosInstance.get).toHaveBeenCalledWith("/equipos/filter?status=activo");
    expect(result).toEqual(mockData);
  });

  it("filtrarEquipos lanza error si axios falla", async () => {
    const error = new Error("Fallo filtro");
    axiosInstance.get.mockRejectedValue(error);

    await expect(filtrarEquipos("error")).rejects.toThrow("Fallo filtro");
  });
});
