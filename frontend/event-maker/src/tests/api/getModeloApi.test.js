import { describe, it, expect, vi, beforeEach } from "vitest";
import axiosInstance from "../../api/axiosInstance";
import { getModeloById } from "../../api/getModelo";

// Simulación de axiosInstance
vi.mock("../../api/axiosInstance");

describe("getModeloById", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("retorna los datos del modelo si la solicitud es exitosa", async () => {
    const id = 101;
    const mockData = { id: 101, nombre: "Modelo X" };
    axiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await getModeloById(id);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/modelo/data/${id}`);
    expect(result).toEqual(mockData);
  });

  it("retorna null si ocurre un error", async () => {
    const id = 999;
    axiosInstance.get.mockRejectedValue(new Error("Error 404"));

    const result = await getModeloById(id);

    expect(axiosInstance.get).toHaveBeenCalledWith(`/modelo/data/${id}`);
    expect(result).toBeNull();
  });
});
