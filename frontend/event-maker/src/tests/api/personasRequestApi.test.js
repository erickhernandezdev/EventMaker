import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock de axiosInstance antes de importarlo
vi.mock("../../api/axiosInstance", () => {
  return {
    default: {
      get: vi.fn()
    }
  };
});

// Ahora puedes importar axios y las funciones a probar
import axios from "../../api/axiosInstance";
import { getAllPersonas, getPersonaById }
  from "../../api/personasRequest";

describe("API personas", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getAllPersonas: debe hacer GET a /personas", async () => {
    const mockData = [{ id: 1, nombre: "Ana" }];
    axios.get.mockResolvedValueOnce({ data: mockData });

    const result = await getAllPersonas();

    expect(axios.get).toHaveBeenCalledWith("/personas");
    expect(result).toEqual(mockData);
  });

  it("getPersonaById: debe hacer GET a /personas/:id y retornar los datos", async () => {
    const mockData = { id: 2, nombre: "Carlos" };
    axios.get.mockResolvedValueOnce({ data: mockData });

    const result = await getPersonaById(2);

    expect(axios.get).toHaveBeenCalledWith("/personas/2");
    expect(result).toEqual(mockData);
  });

  it("getPersonaById: debe retornar null si ocurre un error", async () => {
    const error = new Error("No encontrado");
    axios.get.mockRejectedValueOnce(error);

    const result = await getPersonaById(999); // ID inexistente por ejemplo

    expect(axios.get).toHaveBeenCalledWith("/personas/999");
    expect(result).toBeNull();
  });
});
