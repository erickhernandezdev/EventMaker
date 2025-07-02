import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";

import {
  getAllTiposServicios,
  insertTiposServicios,
  updateTiposServicios,
  deleteTiposServicios,
  buscarTiposServicios,
  filtrarTiposServicios,
} from "../../api/tiposServicios";

vi.mock("../../api/axiosInstance");

describe("tiposServicios API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllTiposServicios realiza GET a /tiposServicios y retorna data", async () => {
    const mockResponse = { data: [{ id: 1, nombre: "Servicio A" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await getAllTiposServicios();

    expect(axiosInstance.get).toHaveBeenCalledWith("/tiposServicios");
    expect(result).toEqual(mockResponse.data);
  });

  it("insertTiposServicios realiza POST a /tiposServicios con datos y retorna data", async () => {
    const nuevoServicio = { nombre: "Servicio B" };
    const mockResponse = { data: { id: 2, ...nuevoServicio } };
    axiosInstance.post.mockResolvedValue(mockResponse);

    const result = await insertTiposServicios(nuevoServicio);

    expect(axiosInstance.post).toHaveBeenCalledWith("/tiposServicios", nuevoServicio);
    expect(result).toEqual(mockResponse.data);
  });

  it("updateTiposServicios realiza PUT a /tiposServicios/:id con nuevos datos y retorna data", async () => {
    const id = 2;
    const nuevosDatos = { nombre: "Servicio C" };
    const mockResponse = { data: { success: true } };
    axiosInstance.put.mockResolvedValue(mockResponse);

    const result = await updateTiposServicios(id, nuevosDatos);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/tiposServicios/${id}`, nuevosDatos);
    expect(result).toEqual(mockResponse.data);
  });

  it("deleteTiposServicios realiza DELETE a /tiposServicios/:id y retorna data", async () => {
    const id = 3;
    const mockResponse = { data: { deleted: true } };
    axiosInstance.delete.mockResolvedValue(mockResponse);

    const result = await deleteTiposServicios(id);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/tiposServicios/${id}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarTiposServicios realiza GET con query y retorna data", async () => {
    const q = "limpieza";
    const mockResponse = { data: [{ id: 4, nombre: "Limpieza Express" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await buscarTiposServicios(q);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/tiposServicios/search?q=${encodeURIComponent(q)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarTiposServicios lanza error si axios falla", async () => {
    const q = "error";
    axiosInstance.get.mockRejectedValue(new Error("fallo búsqueda"));

    await expect(() => buscarTiposServicios(q)).rejects.toThrow("fallo búsqueda");
  });

  it("filtrarTiposServicios realiza GET con filtro y retorna data", async () => {
    const filtro = "A";
    const mockResponse = { data: [{ id: 5, nombre: "Servicio A", estado: "A" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await filtrarTiposServicios(filtro);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/tiposServicios/filter?status=${encodeURIComponent(filtro)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("filtrarTiposServicios lanza error si axios falla", async () => {
    const filtro = "I";
    axiosInstance.get.mockRejectedValue(new Error("fallo filtro"));

    await expect(() => filtrarTiposServicios(filtro)).rejects.toThrow("fallo filtro");
  });
});
