import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import {
  getCentrosController,
  addCentroController,
  updateCentroController,
  deleteCentroController,
  searchCentroController,
  searchCentroControllerByFilter,
} from "../../controllers/centroController.js";
import * as centroModel from "../../models/centroModel.js";

const app = express();
app.use(express.json());
app.get("/centros", getCentrosController);
app.post("/centros", addCentroController);
app.put("/centros/:idCentro", updateCentroController);
app.delete("/centros/:idCentro", deleteCentroController);
app.get("/centros/search", searchCentroController);
app.get("/centros/filter", searchCentroControllerByFilter);

vi.mock("../../models/centroModel.js");

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("GET /centros", () => {
  it("Debe devolver una lista de centros", async () => {
    const mockData = [{ id: 1, nombre: "Centro 1" }];
    centroModel.getCentrosModel.mockResolvedValue(mockData);

    const response = await request(app).get("/centros");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente", async () => {
    centroModel.getCentrosModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/centros");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al obtener centros" });
  });
});

describe("POST /centros", () => {
  it("Debe agregar un centro correctamente", async () => {
    const mockData = { message: "Centro agregado correctamente" };
    const centroInput = {
      NOMBRE: "Centro de Pruebas",
      DESCRIPCION: "Un lugar para eventos",
      ID_DISTRITO: 1,
      ID_PERSONA: 5,
    };

    centroModel.addCentroModel.mockResolvedValue(mockData);

    const response = await request(app).post("/centros").send(centroInput);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al agregar un centro", async () => {
    centroModel.addCentroModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).post("/centros").send({
      NOMBRE: "Centro Fallido",
      DESCRIPCION: "No debería insertarse",
      ID_DISTRITO: 1,
      ID_PERSONA: 5,
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al agregar centro" });
  });
});

describe("PUT /centros/:idCentro", () => {
  it("Debe actualizar un centro correctamente", async () => {
    const mockData = { message: "Centro modificado correctamente" };
    const idCentro = 1;
    const nuevosDatos = {
      nombre: "Centro Actualizado",
      descripcion: "Descripción nueva",
    };

    centroModel.updateCentroModel.mockResolvedValue(mockData);

    const response = await request(app)
      .put(`/centros/${idCentro}`)
      .send(nuevosDatos);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      mensaje: "Centro actualizado correctamente",
      resultado: mockData,
    });
  });

  it("Debe manejar errores correctamente al actualizar un centro", async () => {
    centroModel.updateCentroModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).put("/centros/1").send({
      nombre: "Centro Fallido",
      descripcion: "No debería actualizarse",
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al actualizar el centro" });
  });
});

describe("DELETE /centros/:idCentro", () => {
  it("Debe eliminar un centro correctamente", async () => {
    const idCentro = 1;
    const mockData = {
      mensaje: `Centro con ID ${idCentro} eliminado correctamente.`,
    };

    centroModel.deleteCentroModel.mockResolvedValue(mockData);

    const response = await request(app).delete(`/centros/${idCentro}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al eliminar un centro", async () => {
    centroModel.deleteCentroModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).delete("/centros/1");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al eliminar el centro" });
  });
});

describe("GET /centros/search", () => {
  it("Debe devolver resultados de búsqueda correctamente", async () => {
    const mockData = [{ id: 1, nombre: "Centro de Eventos" }];
    const query = "evento";

    centroModel.searchCentroModel.mockResolvedValue(mockData);

    const response = await request(app).get(`/centros/search?q=${query}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente en la búsqueda", async () => {
    centroModel.searchCentroModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/centros/search?q=evento");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error en la busqueda." });
  });
});

describe("GET /centros/filter", () => {
  it("Debe devolver centros filtrados correctamente", async () => {
    const mockData = [{ id: 2, nombre: "Centro Activo", estado: "activo" }];
    const filtro = "activo";

    centroModel.searchCentroByFilterModel.mockResolvedValue(mockData);

    const response = await request(app).get(`/centros/filter?status=${filtro}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al filtrar", async () => {
    centroModel.searchCentroByFilterModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/centros/filter?status=activo");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al filtrar centros controlador." });
  });

  it("Debe devolver error si no se envía un filtro", async () => {
    const response = await request(app).get("/centros/filter");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "Debe proporcionar un estado de filtrado." });
  });
});
