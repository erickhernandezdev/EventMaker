import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";

import {
  getAllClients,
  deleteClient,
  updateClient,
  buscarClientes,
  filtrarClientes,
} from "../../api/clients";

// Mock global para axiosInstance
vi.mock("../../api/axiosInstance");

describe("API Clientes Functions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllClients debe obtener todos los clientes", async () => {
    const mockData = [{ id: 1, name: "Cliente 1" }];
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await getAllClients();

    expect(axiosInstance.get).toHaveBeenCalledWith("/clients/list");
    expect(result).toEqual(mockData);
  });

  it("deleteClient debe eliminar un cliente por ID", async () => {
    const mockResponse = { message: "Cliente eliminado" };
    axiosInstance.delete.mockResolvedValue({ data: mockResponse });

    const result = await deleteClient(123);

    expect(axiosInstance.delete).toHaveBeenCalledWith("/clients/123");
    expect(result).toEqual(mockResponse);
  });

  it("updateClient debe actualizar cliente por ID con datos nuevos", async () => {
    const mockResponse = { message: "Cliente actualizado" };
    const newData = { name: "Cliente Actualizado" };
    axiosInstance.put.mockResolvedValue({ data: mockResponse });

    const result = await updateClient(123, newData);

    expect(axiosInstance.put).toHaveBeenCalledWith("/clients/123", newData);
    expect(result).toEqual(mockResponse);
  });

  it("buscarClientes debe buscar clientes correctamente", async () => {
    const mockData = [{ id: 1, name: "Cliente Buscado" }];
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await buscarClientes("query");

    expect(axiosInstance.get).toHaveBeenCalledWith("/clients/search?q=query");
    expect(result).toEqual(mockData);
  });

  it("buscarClientes lanza error si axios falla", async () => {
    const error = new Error("Fallo búsqueda");
    axiosInstance.get.mockRejectedValue(error);

    await expect(buscarClientes("fail")).rejects.toThrow("Fallo búsqueda");
  });

  it("filtrarClientes debe aplicar filtro correctamente", async () => {
    const mockData = [{ id: 1, status: "active" }];
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await filtrarClientes("active");

    expect(axiosInstance.get).toHaveBeenCalledWith("/clients/filter?status=active");
    expect(result).toEqual(mockData);
  });

  it("filtrarClientes lanza error si axios falla", async () => {
    const error = new Error("Fallo filtro");
    axiosInstance.get.mockRejectedValue(error);

    await expect(filtrarClientes("fail")).rejects.toThrow("Fallo filtro");
  });
});
