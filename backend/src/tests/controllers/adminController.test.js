import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import {
  getAdminsController,
  addAdminController,
  updateAdminController,
  deleteAdminController,
  searchAdminController,
  searchAdminControllerByFilter,
} from "../../controllers/adminController.js";
import * as adminModel from "../../models/adminModel.js";

const app = express();
app.use(express.json());
app.get("/administradores", getAdminsController);
app.post("/administradores", addAdminController);
app.put("/administradores/:idAdmin", updateAdminController);
app.delete("/administradores/:idAdmin", deleteAdminController);
app.get("/administradores/search", searchAdminController);
app.get("/administradores/filter", searchAdminControllerByFilter);

vi.mock("../../models/adminModel.js");

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("GET /administradores", () => {
  it("Debe devolver una lista de administradores", async () => {
    const mockData = [
      { id: 1, correo: "admin@test.com", nombre: "Admin Test" },
    ];
    adminModel.getAdminsModel.mockResolvedValue(mockData);

    const response = await request(app).get("/administradores");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente", async () => {
    adminModel.getAdminsModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/administradores");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al obtener los administradores",
    });
  });
});

describe("POST /administradores", () => {
  it("Debe agregar un administrador correctamente", async () => {
    const mockData = { message: "Admin agregado correctamente" };
    const adminInput = {
      CORREO_ELECTRONICO: "newadmin@test.com",
      HASH_CONTRASENA: "password123",
      PRIMER_NOMBRE: "Nuevo",
      SEGUNDO_NOMBRE: "Admin",
      PRIMER_APELLIDO: "Test",
      SEGUNDO_APELLIDO: "Usuario",
      DOCUMENTO_IDENTIDAD: "123456",
      FECHA_NACIMIENTO: "1990-01-01",
      TELEFONO_CONTACTO: "987654321",
      DIRECCION_RESIDENCIA: "Calle Falsa 123",
      FECHA_REGISTRO: "2025-06-10",
      ESTADO: "A",
      ID_ROL_USUARIO: "A",
    };

    adminModel.addAdminModel.mockResolvedValue(mockData);

    const response = await request(app)
      .post("/administradores")
      .send(adminInput);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al agregar un administrador", async () => {
    adminModel.addAdminModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).post("/administradores").send({
      CORREO_ELECTRONICO: "failadmin@test.com",
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al agregar Administrador" });
  });
});

describe("PUT /administradores/:idAdmin", () => {
  it("Debe actualizar un administrador correctamente", async () => {
    const mockData = { message: "Admin modificado correctamente" };
    const idAdmin = 1;
    const nuevosDatos = {
      CORREO_ELECTRONICO: "updatedadmin@test.com",
      PRIMER_NOMBRE: "Admin",
      SEGUNDO_NOMBRE: "Modificado",
      PRIMER_APELLIDO: "Test",
      SEGUNDO_APELLIDO: "Actualizado",
      DOCUMENTO_IDENTIDAD: "654321",
      FECHA_NACIMIENTO: "1985-05-10",
      TELEFONO_CONTACTO: "123456789",
      DIRECCION_RESIDENCIA: "Nueva dirección",
      FECHA_REGISTRO: "2025-06-10",
      ESTADO: "A",
      ID_ROL_USUARIO: "A",
    };

    adminModel.updateAdminModel.mockResolvedValue(mockData);

    const response = await request(app)
      .put(`/administradores/${idAdmin}`)
      .send(nuevosDatos);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      mensaje: "Admin actualizado correctamente",
      resultado: mockData,
    });
  });

  it("Debe manejar errores correctamente al actualizar un administrador", async () => {
    adminModel.updateAdminModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).put("/administradores/1").send({
      CORREO_ELECTRONICO: "failupdate@test.com",
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al actualizar el Admin" });
  });
});

describe("DELETE /administradores/:idAdmin", () => {
  it("Debe eliminar un administrador correctamente", async () => {
    const idAdmin = 1;
    const mockData = {
      mensaje: `Admin con ID ${idAdmin} eliminado correctamente.`,
    };

    adminModel.deleteAdminModel.mockResolvedValue(mockData);

    const response = await request(app).delete(`/administradores/${idAdmin}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al eliminar un administrador", async () => {
    adminModel.deleteAdminModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).delete("/administradores/1");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error al eliminar el Admin" });
  });
});

describe("GET /administradores/search", () => {
  it("Debe devolver resultados de búsqueda correctamente", async () => {
    const mockData = [
      { id: 1, nombre: "Admin Test", correo: "admin@test.com" },
    ];
    const query = "admin";

    adminModel.searchAdminsModel.mockResolvedValue(mockData);

    const response = await request(app).get(
      `/administradores/search?q=${query}`
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente en la búsqueda", async () => {
    adminModel.searchAdminsModel.mockRejectedValue(new Error("DB Error"));

    const response = await request(app).get("/administradores/search?q=admin");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Error en la busqueda." });
  });
});

describe("GET /administradores/filter", () => {
  it("Debe devolver administradores filtrados correctamente", async () => {
    const mockData = [{ id: 2, nombre: "Admin Activo", estado: "A" }];
    const filtro = "A";

    adminModel.searchAdminsByFilterModel.mockResolvedValue(mockData);

    const response = await request(app).get(
      `/administradores/filter?status=${filtro}`
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockData);
  });

  it("Debe manejar errores correctamente al filtrar", async () => {
    adminModel.searchAdminsByFilterModel.mockRejectedValue(
      new Error("DB Error")
    );

    const response = await request(app).get("/administradores/filter?status=A");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: "Error al filtrar administradores controlador.",
    });
  });

  it("Debe devolver error si no se envía un filtro", async () => {
    const response = await request(app).get("/administradores/filter");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: "Debe proporcionar un estado de filtrado.",
    });
  });
});
