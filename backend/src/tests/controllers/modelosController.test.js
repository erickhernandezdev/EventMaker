import { describe, it, expect, vi, beforeEach } from "vitest";
import * as modeloEquipoModel from "../../models/modeloEquipoModel.js";
// Importamos los controladores
import {
  getModeloController,
  addModeloController,
  deleteModeloController,
  updateModeloController,
  searchModeloController,
  filterModeloController
} from "../../controllers/modeloEquipoController.js";

const mockResponse = () => {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
};

// Realizamos las pruebas del controlador en un solo bloque "describe"
describe("modeloEquipoController", () => {
  // Antes de cada prueba, limpiamos los mocks. 
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getModeloController éxito", async () => {
    const mockData = {
      modelos: [{
        ID_MODELO_EQUIPO: 1, NOMBRE: "modelo_1", MARCA: "marca",
        MODELO: "modelo", DESCRIPCION: "ESTO ES UNA DESCRIPCION", ID_TIPO_EQUIPO: 2, ID_PERSONA: 17
      }],
      tipos: [{ ID_TIPO_EQUIPO: 1, NOMBRE: "tipo_1" }],
    };
    // hacemos que getModelosEquipo siempre devuelva "mockData"
    vi.spyOn(modeloEquipoModel, "getModelosEquipo").mockResolvedValue(mockData);

    const req = {};
    const res = mockResponse();
    // llamamos al modelo
    await getModeloController(req, res);

    expect(res.json).toHaveBeenCalledWith(mockData);
    // Verifica que res se haya llamado con el código por defecto 
    expect(res.status).not.toHaveBeenCalled();
  });

  it("addModeloController éxito", async () => {
    const req = {
      body: {
        ID_MODELO_EQUIPO: 1, NOMBRE: "modelo_1", MARCA: "marca",
        MODELO: "modelo", DESCRIPCION: "ESTO ES UNA DESCRIPCION", ID_TIPO_EQUIPO: 2, ID_PERSONA: 17
      },
    };
    const res = mockResponse();

    vi.spyOn(modeloEquipoModel, "addModeloModel").mockResolvedValue({ message: "OK" });

    await addModeloController(req, res);
    // Verificamos que el res tenga código 200
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ message: "OK" });
  });

  it("deleteModeloController éxito", async () => {
    const req = { params: { ID_MODELO_EQUIPO: 1 } };
    const res = mockResponse();

    vi.spyOn(modeloEquipoModel, "deleteModeloModel").mockResolvedValue({ mensaje: "mensaje..." });

    await deleteModeloController(req, res);
    // Verificamos que el res tenga código 200
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ mensaje: "mensaje..." });
  });

  it("updateModeloController éxito", async () => {
    const req = {
      params: { idModeloEquipo: 7 },
      body: {
        ID_MODELO_EQUIPO: 1, NOMBRE: "modelo_1", MARCA: "marca",
        MODELO: "modelo", DESCRIPCION: "ESTO ES UNA DESCRIPCION", ID_TIPO_EQUIPO: 2, ID_PERSONA: 17
      },
    };
    const res = mockResponse();
    // updateModeloModel siempre devuelve el valor indicado
    vi.spyOn(modeloEquipoModel, "updateModeloModel").mockResolvedValue({ message: "oki" });

    await updateModeloController(req, res);
    expect(res.json).toHaveBeenCalledWith({
      mensaje: "Modelo de equipo actualizado correctamente",
      resultado: { message: "oki" },
    });
  });

  it("searchModeloController éxito", async () => {
    const req = { query: { q: "modelo" } };
    const res = mockResponse();

    const resultado = [{
      ID_MODELO_EQUIPO: 1, NOMBRE: "modelo_1", MARCA: "marca",
      MODELO: "modelo", DESCRIPCION: "ESTO ES UNA DESCRIPCION", ID_TIPO_EQUIPO: 2, ID_PERSONA: 17
    }];
    vi.spyOn(modeloEquipoModel, "searchModelosModel").mockResolvedValue(resultado);

    await searchModeloController(req, res);
    expect(res.json).toHaveBeenCalledWith(resultado);
  });

  it("filterModeloController éxito", async () => {
    const req = { query: { status: "NOMBRE_AZ" } };
    const res = mockResponse();

    const resultado = [{
      ID_MODELO_EQUIPO: 1, NOMBRE: "modelo_1", MARCA: "marca",
      MODELO: "modelo", DESCRIPCION: "ESTO ES UNA DESCRIPCION", ID_TIPO_EQUIPO: 2, ID_PERSONA: 17
    }];
    // filterModelosModel siempre devuelve el objeto `resultado`
    vi.spyOn(modeloEquipoModel, "filterModelosModel").mockResolvedValue(resultado);

    await filterModeloController(req, res);
    expect(res.json).toHaveBeenCalledWith(resultado);
  });

  it("filterModeloController sin filtro", async () => {
    // la "query" está vacía, es decir, no indica "orden" que necesita el modelo
    const req = { query: {} };
    const res = mockResponse();

    await filterModeloController(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "Debe proporcionar un orden de filtrado." });
  });

  it("filterModeloController error de servidor: 500", async () => {
    const req = { query: { status: "NOMBRE_AZ" } };
    const res = mockResponse();
    // Generamos un error que es igual al que "lanza" el modelo cuando la comunicación con la BD falla o hay un error en la BD
    vi.spyOn(modeloEquipoModel, "filterModelosModel").mockRejectedValue(new Error("Error al filtrar los modelos de equipo."));

    await filterModeloController(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "Error al filtrar el modelo de equipo." });
  });
});
