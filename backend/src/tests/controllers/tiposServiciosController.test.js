import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import {
  getTiposServiciosController,
  addTiposServiciosController,
  updateTiposServiciosController,
  deleteTiposServiciosController,
  searchTiposServiciosController,
  searchTiposServiciosControllerByFilter,
} from "../../controllers/tiposServiciosController.js";
import * as tiposServiciosModel from "../../models/tiposServiciosModel.js";

const app = express();
app.use(express.json());
app.get("/tiposServicios", getTiposServiciosController);
app.post("/tiposServicios", addTiposServiciosController);
app.put("/tiposServicios/:idTipoServicio", updateTiposServiciosController);
app.delete("/tiposServicios/:idTipoServicio", deleteTiposServiciosController);
app.get("/tiposServicios/search", searchTiposServiciosController);
app.get("/tiposServicios/filter", searchTiposServiciosControllerByFilter);

vi.mock("../../models/tiposServiciosModel.js");

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("GET /tiposServicios", () => {
  it("Debe devolver una lista de tipos de servicios", async () => {
    const mockData = [{ id: 1, nombre: "Tipo Servicio Test" }];
    tiposServiciosModel.getTiposServiciosModel.mockResolvedValue(mockData);

    const response = await request(app).get("/tiposServicios");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente", async () => {
    tiposServiciosModel.getTiposServiciosModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).get("/tiposServicios");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al obtener tipos de servicios",
    });
  });
});

describe("POST /tiposServicios", () => {
  it("Debe agregar un tipo de servicio correctamente", async () => {
    const mockData = { message: "Tipo de Servicio agregado correctamente" };
    const servicioInput = {
      NOMBRE: "Nuevo Tipo",
      DESCRIPCION: "Descripción del tipo",
      ID_PERSONA: 1,
    };

    tiposServiciosModel.addTiposServiciosModel.mockResolvedValue(mockData);

    const response = await request(app)
      .post("/tiposServicios")
      .send(servicioInput);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al agregar un tipo de servicio", async () => {
    tiposServiciosModel.addTiposServiciosModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).post("/tiposServicios").send({
      NOMBRE: "Fallido",
      DESCRIPCION: "No debería insertarse",
      ID_PERSONA: 1,
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al agregar el tipo de servicio.",
    });
  });
});

describe("PUT /tiposServicios/:idTipoServicio", () => {
  it("Debe actualizar un tipo de servicio correctamente", async () => {
    const mockData = { message: "Tipo de Servicio modificado correctamente." };
    const idTipoServicio = 1;
    const nuevosDatos = {
      NOMBRE: "Actualizado",
      DESCRIPCION: "Descripción nueva",
      ID_PERSONA: 2,
    };

    tiposServiciosModel.updateTiposServiciosModel.mockResolvedValue(mockData);

    const response = await request(app)
      .put(`/tiposServicios/${idTipoServicio}`)
      .send(nuevosDatos);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      mensaje: "Tipo de Servicio actualizado correctamente",
      resultado: mockData,
    });
  });

  it("Debe manejar errores correctamente al actualizar un tipo de servicio", async () => {
    tiposServiciosModel.updateTiposServiciosModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).put("/tiposServicios/1").send({
      NOMBRE: "Fallido",
      DESCRIPCION: "No debería actualizarse",
      ID_PERSONA: 2,
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al actualizar el tipo de servicio.",
    });
  });
});

describe("DELETE /tiposServicios/:idTipoServicio", () => {
  it("Debe eliminar un tipo de servicio correctamente", async () => {
    const idTipoServicio = 1;
    const mockData = {
      mensaje: `Tipo de Servicio con ID ${idTipoServicio} eliminado correctamente.`,
    };

    tiposServiciosModel.deleteTiposServiciosModel.mockResolvedValue(mockData);

    const response = await request(app).delete(
      `/tiposServicios/${idTipoServicio}`
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al eliminar un tipo de servicio", async () => {
    tiposServiciosModel.deleteTiposServiciosModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).delete("/tiposServicios/1");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al eliminar el tipo de servicio.",
    });
  });
});

describe("GET /tiposServicios/search", () => {
  it("Debe devolver resultados de búsqueda correctamente", async () => {
    const mockData = [
      {
        id: 1,
        nombre: "Servicio Test",
        descripcion: "Descripción del servicio",
      },
    ];
    const query = "servicio";

    tiposServiciosModel.searchTiposServiciosModel.mockResolvedValue(mockData);

    const response = await request(app).get(
      `/tiposServicios/search?q=${query}`
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente en la búsqueda", async () => {
    tiposServiciosModel.searchTiposServiciosModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).get(
      "/tiposServicios/search?q=servicio"
    );

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error en la busqueda." });
  });
});

describe("GET /tiposServicios/filter", () => {
  it("Debe devolver tipos de servicios filtrados correctamente", async () => {
    const mockData = [{ id: 2, nombre: "Servicio Activo", estado: "A" }];
    const filtro = "A";

    tiposServiciosModel.searchTiposServiciosByFilterModel.mockResolvedValue(
      mockData
    );

    const response = await request(app).get(
      `/tiposServicios/filter?status=${filtro}`
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al filtrar", async () => {
    tiposServiciosModel.searchTiposServiciosByFilterModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).get("/tiposServicios/filter?status=A");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al filtrar tipo servicio controlador.",
    });
  });

  it("Debe devolver error si no se envía un filtro", async () => {
    const response = await request(app).get("/tiposServicios/filter");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: "Debe proporcionar un estado de filtrado.",
    });
  });
});
