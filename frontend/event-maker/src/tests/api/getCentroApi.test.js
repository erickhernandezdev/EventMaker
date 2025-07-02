import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";
import { getCentroById } from "../../api/getCentro";

// Simulamos axiosInstance
vi.mock("../../api/axiosInstance");

describe("getCentroById", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debe retornar datos del centro si la solicitud es exitosa", async () => {
    const id = 123;
    const mockData = { id: 123, nombre: "Centro ABC" };
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await getCentroById(id);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/centros/data/${id}`);
    expect(result).toEqual(mockData);
  });

  it("debe retornar null si ocurre un error en la solicitud", async () => {
    const id = 456;
    const error = new Error("Error de red");
    axiosInstance.get.mockRejectedValue(error);

    const result = await getCentroById(id);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/centros/data/${id}`);
    expect(result).toBeNull();
  });
});
