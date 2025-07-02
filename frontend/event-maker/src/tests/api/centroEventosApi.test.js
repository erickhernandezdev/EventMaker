import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";

import {
  getAllCentros,
  insertCentro,
  updateCentro,
  deleteCentro,
  buscarCentros,
  filtrarCentros,
} from "../../api/centroEventos";

vi.mock("../../api/axiosInstance");

describe("centroEventos API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllCentros realiza GET a /centros y retorna data", async () => {
    const mockResponse = { data: [{ id: 1, nombre: "Centro 1" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await getAllCentros();

    expect(axiosInstance.get).toHaveBeenCalledWith("/centros");
    expect(result).toEqual(mockResponse.data);
  });

  it("insertCentro realiza POST a /centros con datos y retorna data", async () => {
    const nuevoCentro = { nombre: "Nuevo Centro" };
    const mockResponse = { data: { id: 2, ...nuevoCentro } };
    axiosInstance.post.mockResolvedValue(mockResponse);

    const result = await insertCentro(nuevoCentro);

    expect(axiosInstance.post).toHaveBeenCalledWith("/centros", nuevoCentro);
    expect(result).toEqual(mockResponse.data);
  });

  it("updateCentro realiza PUT a /centros/:id con nuevos datos y retorna data", async () => {
    const id = 2;
    const nuevosDatos = { nombre: "Centro Actualizado" };
    const mockResponse = { data: { success: true } };
    axiosInstance.put.mockResolvedValue(mockResponse);

    const result = await updateCentro(id, nuevosDatos);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/centros/${id}`, nuevosDatos);
    expect(result).toEqual(mockResponse.data);
  });

  it("deleteCentro realiza DELETE a /centros/:id y retorna data", async () => {
    const id = 2;
    const mockResponse = { data: { deleted: true } };
    axiosInstance.delete.mockResolvedValue(mockResponse);

    const result = await deleteCentro(id);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/centros/${id}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarCentros realiza GET con query y retorna data", async () => {
    const q = "evento";
    const mockResponse = { data: [{ id: 3, nombre: "Evento Centro" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await buscarCentros(q);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/centros/search?q=${encodeURIComponent(q)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarCentros lanza error si axios falla", async () => {
    const q = "error";
    axiosInstance.get.mockRejectedValue(new Error("Error en búsqueda"));

    await expect(() => buscarCentros(q)).rejects.toThrow("Error en búsqueda");
  });

  it("filtrarCentros realiza GET con filtro y retorna data", async () => {
    const filtro = "A";
    const mockResponse = { data: [{ id: 4, nombre: "Centro A", estado: "A" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await filtrarCentros(filtro);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/centros/filter?status=${encodeURIComponent(filtro)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("filtrarCentros lanza error si axios falla", async () => {
    const filtro = "I";
    axiosInstance.get.mockRejectedValue(new Error("Error en filtro"));

    await expect(() => filtrarCentros(filtro)).rejects.toThrow("Error en filtro");
  });
});
