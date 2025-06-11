import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import {
  getServiciosController,
  addServicioController,
  updateServicioController,
  deleteServicioController,
  searchServicioController,
  searchServicioControllerByFilter,
} from "../../controllers/serviciosController.js";
import * as servicioModel from "../../models/servicioModel.js";

const app = express();
app.use(express.json());
app.get("/servicios", getServiciosController);
app.post("/servicios", addServicioController);
app.put("/servicios/:idServicio", updateServicioController);
app.delete("/servicios/:idServicio", deleteServicioController);
app.get("/servicios/search", searchServicioController);
app.get("/servicios/filter", searchServicioControllerByFilter);

vi.mock("../../models/servicioModel.js");

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("GET /servicios", () => {
  it("Debe devolver una lista de servicios", async () => {
    const mockData = [{ id: 1, nombre: "Servicio Test" }];
    servicioModel.getServiciosModel.mockResolvedValue(mockData);

    const response = await request(app).get("/servicios");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente", async () => {
    servicioModel.getServiciosModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/servicios");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al obtener servicios" });
  });
});

describe("POST /servicios", () => {
  it("Debe agregar un servicio correctamente", async () => {
    const mockData = { message: "Servicio agregado correctamente" };
    const servicioInput = {
      NOMBRE: "Nuevo Servicio",
      DESCRIPCION: "Descripción del servicio",
      PRECIO_UNIDAD_SERVICIO: 100,
      ID_PERSONA: 2,
      ID_TIPO_SERVICIO: 1,
    };

    servicioModel.addServicioModel.mockResolvedValue(mockData);

    const response = await request(app).post("/servicios").send(servicioInput);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al agregar un servicio", async () => {
    servicioModel.addServicioModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).post("/servicios").send({
      NOMBRE: "Servicio Fallido",
      DESCRIPCION: "No debería insertarse",
      PRECIO_UNIDAD_SERVICIO: 50,
      ID_PERSONA: 2,
      ID_TIPO_SERVICIO: 1,
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al agregar servicio" });
  });
});

describe("PUT /servicios/:idServicio", () => {
  it("Debe actualizar un servicio correctamente", async () => {
    const mockData = { message: "Servicio modificado correctamente" };
    const idServicio = 1;
    const nuevosDatos = {
      nombre: "Servicio Modificado",
      descripcion: "Nueva descripción",
      disponible: true,
      precio: 200,
    };

    servicioModel.updateServicioModel.mockResolvedValue(mockData);

    const response = await request(app)
      .put(`/servicios/${idServicio}`)
      .send(nuevosDatos);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      mensaje: "Servicio actualizado correctamente",
      resultado: mockData,
    });
  });

  it("Debe manejar errores correctamente al actualizar un servicio", async () => {
    servicioModel.updateServicioModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).put("/servicios/1").send({
      nombre: "Servicio Fallido",
      descripcion: "No debería actualizarse",
      disponible: false,
      precio: 150,
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al actualizar el servicio" });
  });
});

describe("DELETE /servicios/:idServicio", () => {
  it("Debe eliminar un servicio correctamente", async () => {
    const idServicio = 1;
    const mockData = {
      mensaje: `Servicio con ID ${idServicio} eliminado correctamente.`,
    };

    servicioModel.deleteServicioModel.mockResolvedValue(mockData);

    const response = await request(app).delete(`/servicios/${idServicio}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al eliminar un servicio", async () => {
    servicioModel.deleteServicioModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).delete("/servicios/1");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al eliminar el servicio" });
  });
});

describe("GET /servicios/search", () => {
  it("Debe devolver resultados de búsqueda correctamente", async () => {
    const mockData = [{ id: 1, nombre: "Servicio Test", precio: 100 }];
    const query = "servicio";

    servicioModel.searchServicioModel.mockResolvedValue(mockData);

    const response = await request(app).get(`/servicios/search?q=${query}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente en la búsqueda", async () => {
    servicioModel.searchServicioModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/servicios/search?q=servicio");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error en la busqueda." });
  });
});

describe("GET /servicios/filter", () => {
  it("Debe devolver servicios filtrados correctamente", async () => {
    const mockData = [{ id: 2, nombre: "Servicio Disponible", estado: "A" }];
    const filtro = "A";

    servicioModel.searchServicioByFilterModel.mockResolvedValue(mockData);

    const response = await request(app).get(`/servicios/filter?status=${filtro}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al filtrar", async () => {
    servicioModel.searchServicioByFilterModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/servicios/filter?status=A");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al filtrar servicios controlador." });
  });

  it("Debe devolver error si no se envía un filtro", async () => {
    const response = await request(app).get("/servicios/filter");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "Debe proporcionar un estado de filtrado." });
  });
});
