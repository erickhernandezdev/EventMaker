// backend/src/tests/config/databaseConfig.test.js
import { describe, it, expect, vi, beforeEach } from "vitest";

process.env.DB_WALLER_LOCATION = "/ruta/fake/wallet";
process.env.DB_USER = "test_user";
process.env.DB_PASSWORD = "test_pass";
process.env.DB_CONNECTION_STRING = "test_connection_string";

vi.mock("oracledb", () => {
  return {
    default: {
      initOracleClient: vi.fn(),
      getConnection: vi.fn(),
      OUT_FORMAT_OBJECT: 1,
    },
  };
});

describe("databaseConfig", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Debe llamar a initOracleClient con walletLocation desde .env", async () => {
    const { default: oracledb } = await import("oracledb");
    await import("../../config/databaseConfig.js");

    expect(oracledb.initOracleClient).toHaveBeenCalledWith({
      walletLocation: process.env.DB_WALLER_LOCATION,
    });
  });

  it("getConnection debe llamar a oracledb.getConnection con credenciales", async () => {
    const { default: oracledb } = await import("oracledb");
    const databaseConfig = await import("../../config/databaseConfig.js");

    const fakeConnection = {};
    oracledb.getConnection.mockResolvedValue(fakeConnection);

    const conn = await databaseConfig.getConnection();

    expect(oracledb.getConnection).toHaveBeenCalledWith({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectionString: process.env.DB_CONNECTION_STRING,
    });
    expect(conn).toBe(fakeConnection);
  });

  // ... y así con los demás tests
});
