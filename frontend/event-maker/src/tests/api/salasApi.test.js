import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../../api/axiosInstance", () => ({
  default: {
    defaults: { baseURL: "http://localhost:3000" },
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}));


import axiosInstance from "../../api/axiosInstance";
import {
  getAllSalas,
  insertSala,
  updateSala,
  deleteSala,
  buscarSalas,
  filtrarSalas
} from "../../api/salas";

describe("API Salas", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllSalas: debe hacer GET a /salas", async () => {
    const mockData = [{ id: 1, nombre: "Sala 1" }];
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await getAllSalas();

    expect(axiosInstance.get).toHaveBeenCalledWith("/salas");
    expect(result).toEqual(mockData);
  });

  it("insertSala: debe hacer POST a /salas con datosSala", async () => {
    const datosSala = { nombre: "Sala nueva" };
    const mockData = { id: 2, ...datosSala };
    axiosInstance.post.mockResolvedValueOnce({ data: mockData });

    const result = await insertSala(datosSala);

    expect(axiosInstance.post).toHaveBeenCalledWith("/salas", datosSala);
    expect(result).toEqual(mockData);
  });

  it("updateSala: debe hacer PUT a /salas/:id con nuevosDatos", async () => {
    const idSala = 3;
    const nuevosDatos = { nombre: "Sala actualizada" };
    const mockData = { id: idSala, ...nuevosDatos };
    axiosInstance.put.mockResolvedValueOnce({ data: mockData });

    const result = await updateSala(idSala, nuevosDatos);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/salas/${idSala}`, nuevosDatos);
    expect(result).toEqual(mockData);
  });

  it("deleteSala: debe hacer DELETE a /salas/:id", async () => {
    const idSala = 4;
    const mockData = { success: true };
    axiosInstance.delete.mockResolvedValueOnce({ data: mockData });

    const result = await deleteSala(idSala);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/salas/${idSala}`);
    expect(result).toEqual(mockData);
  });

  it("buscarSalas: debe hacer GET a /salas/search?q=query y retornar datos", async () => {
    const q = "Sala";
    const mockData = [{ id: 5, nombre: "Sala de prueba" }];
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await buscarSalas(q);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/salas/search?q=${encodeURIComponent(q)}`);
    expect(result).toEqual(mockData);
  });

  it("buscarSalas: debe lanzar error si falla la petición", async () => {
    const q = "Sala";
    const error = new Error("Error en búsqueda");
    axiosInstance.get.mockRejectedValueOnce(error);

    await expect(buscarSalas(q)).rejects.toThrow("Error en búsqueda");
    expect(axiosInstance.get).toHaveBeenCalledWith(`/salas/search?q=${encodeURIComponent(q)}`);
  });

  it("filtrarSalas: debe hacer GET a /salas/filter?status=filtro y retornar datos", async () => {
    const filtro = "activo";
    const mockData = [{ id: 6, nombre: "Sala activa" }];
    axiosInstance.get.mockResolvedValueOnce({ data: mockData });

    const result = await filtrarSalas(filtro);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/salas/filter?status=${encodeURIComponent(filtro)}`);
    expect(result).toEqual(mockData);
  });

  it("filtrarSalas: debe lanzar error si falla la petición", async () => {
    const filtro = "activo";
    const error = new Error("Error en filtro");
    axiosInstance.get.mockRejectedValueOnce(error);

    await expect(filtrarSalas(filtro)).rejects.toThrow("Error en filtro");
    expect(axiosInstance.get).toHaveBeenCalledWith(`/salas/filter?status=${encodeURIComponent(filtro)}`);
  });
});
