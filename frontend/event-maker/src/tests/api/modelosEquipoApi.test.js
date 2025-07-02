import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";

import {
  getAllModelosEquipo,
  insertModeloEquipo,
  updateModeloEquipo,
  deleteModeloEquipo,
  buscarModelos,
  filtrarModelosEquipo,
} from "../../api/modelosEquipo";

vi.mock("../../api/axiosInstance");

describe("modelosEquipo API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllModelosEquipo realiza GET a /modelosEquipo y retorna data", async () => {
    const mockResponse = { data: [{ id: 1, nombre: "Modelo X" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await getAllModelosEquipo();

    expect(axiosInstance.get).toHaveBeenCalledWith("/modelosEquipo");
    expect(result).toEqual(mockResponse.data);
  });

  it("insertModeloEquipo realiza POST a /modelosEquipo con datos y retorna data", async () => {
    const nuevoModelo = { nombre: "Modelo Y" };
    const mockResponse = { data: { id: 2, ...nuevoModelo } };
    axiosInstance.post.mockResolvedValue(mockResponse);

    const result = await insertModeloEquipo(nuevoModelo);

    expect(axiosInstance.post).toHaveBeenCalledWith("/modelosEquipo", nuevoModelo);
    expect(result).toEqual(mockResponse.data);
  });

  it("updateModeloEquipo realiza PUT a /modelosEquipo/:id con nuevos datos y retorna data", async () => {
    const id = 2;
    const nuevosDatos = { nombre: "Modelo Z" };
    const mockResponse = { data: { success: true } };
    axiosInstance.put.mockResolvedValue(mockResponse);

    const result = await updateModeloEquipo(id, nuevosDatos);

    expect(axiosInstance.put).toHaveBeenCalledWith(`/modelosEquipo/${id}`, nuevosDatos);
    expect(result).toEqual(mockResponse.data);
  });

  it("deleteModeloEquipo realiza DELETE a /modelosEquipo/:id y retorna data", async () => {
    const id = 2;
    const mockResponse = { data: { deleted: true } };
    axiosInstance.delete.mockResolvedValue(mockResponse);

    const result = await deleteModeloEquipo(id);

    expect(axiosInstance.delete).toHaveBeenCalledWith(`/modelosEquipo/${id}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarModelos realiza GET con query y retorna data", async () => {
    const q = "router";
    const mockResponse = { data: [{ id: 3, nombre: "Router Modelo" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await buscarModelos(q);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/modelosEquipo/search?q=${encodeURIComponent(q)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("buscarModelos lanza error si axios falla", async () => {
    const q = "error";
    axiosInstance.get.mockRejectedValue(new Error("fallo"));

    await expect(() => buscarModelos(q)).rejects.toThrow("fallo");
  });

  it("filtrarModelosEquipo realiza GET con filtro y retorna data", async () => {
    const filtro = "A";
    const mockResponse = { data: [{ id: 4, nombre: "Modelo A", estado: "A" }] };
    axiosInstance.get.mockResolvedValue(mockResponse);

    const result = await filtrarModelosEquipo(filtro);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/modelosEquipo/filter?status=${encodeURIComponent(filtro)}`);
    expect(result).toEqual(mockResponse.data);
  });

  it("filtrarModelosEquipo lanza error si axios falla", async () => {
    const filtro = "I";
    axiosInstance.get.mockRejectedValue(new Error("fallo en filtro"));

    await expect(() => filtrarModelosEquipo(filtro)).rejects.toThrow("fallo en filtro");
  });
});
