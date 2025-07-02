import { describe, it, expect, vi, beforeEach } from "vitest";
import { addAuth, getAuthHeader } from "../../api/utils";

describe("utils", () => {
  // Mock simple de localStorage para Node
  const localStorageMock = (() => {
    let store = {};
    return {
      getItem(key) {
        return store[key] || null;
      },
      setItem(key, value) {
        store[key] = value.toString();
      },
      removeItem(key) {
        delete store[key];
      },
      clear() {
        store = {};
      },
    };
  })();

  beforeEach(() => {
    vi.restoreAllMocks();
    // Reemplazamos global.localStorage por nuestro mock
    global.localStorage = localStorageMock;
    localStorage.clear();
  });

  it("addAuth debe retornar objeto con header Authorization correcto", () => {
    const token = "abc123";
    const expected = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    expect(addAuth(token)).toEqual(expected);
  });

  it("getAuthHeader retorna header con JWT correcto si localStorage tiene authData válido", () => {
    const fakeJwt = "token123";
    const authData = JSON.stringify({ jwt: fakeJwt });
    localStorage.setItem("authData", authData);

    const result = getAuthHeader();

    expect(result).toEqual({
      headers: {
        Authorization: `Bearer ${fakeJwt}`,
      },
    });
  });

  it("getAuthHeader retorna header con token 'NULL' si no hay authData en localStorage", () => {
    localStorage.removeItem("authData");

    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => { });

    const result = getAuthHeader();

    expect(result).toEqual({
      headers: {
        Authorization: "Bearer NULL",
      },
    });

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "Error al obtener credenciales:",
      "Datos de autenticación no encontrado en `local storage`"
    );

    consoleErrorSpy.mockRestore();
  });

  it("getAuthHeader retorna header con token 'NULL' si authData no tiene jwt", () => {
    const invalidAuthData = JSON.stringify({ noJwt: "x" });
    localStorage.setItem("authData", invalidAuthData);

    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => { });

    const result = getAuthHeader();

    expect(result).toEqual({
      headers: {
        Authorization: "Bearer NULL",
      },
    });

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "Error al obtener credenciales:",
      "JWT no encontrado en en los datos de autenticación"
    );

    consoleErrorSpy.mockRestore();
  });

  it("getAuthHeader retorna header con token 'NULL' si authData es JSON inválido", () => {
    localStorage.setItem("authData", "no es json");

    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => { });

    const result = getAuthHeader();

    expect(result).toEqual({
      headers: {
        Authorization: "Bearer NULL",
      },
    });

    expect(consoleErrorSpy).toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
  });
});
