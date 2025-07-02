import { describe, it, expect, vi, beforeEach } from 'vitest';
import axiosInstance from '../../api/axiosInstance';

import {
  getAllServicios,
  insertServicio,
  updateServicio,
  deleteServicio,
  buscarServicios,
  filtrarServicios,
} from '../../api/servicios';

// Mock de axiosInstance
vi.mock('../../api/axiosInstance', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  }
}));

describe('servicios', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getAllServicios debe hacer una solicitud GET a /servicios', async () => {
    axiosInstance.get.mockResolvedValue({ data: ['servicio1', 'servicio2'] });

    const data = await getAllServicios();
    expect(axiosInstance.get).toHaveBeenCalledWith('/servicios');
    expect(data).toEqual(['servicio1', 'servicio2']);
  });

  it('insertServicio debe hacer POST a /servicios con los datos', async () => {
    const servicio = { nombre: 'Nuevo Servicio' };
    axiosInstance.post.mockResolvedValue({ data: { id: 1, ...servicio } });

    const data = await insertServicio(servicio);
    expect(axiosInstance.post).toHaveBeenCalledWith('/servicios', servicio);
    expect(data).toEqual({ id: 1, nombre: 'Nuevo Servicio' });
  });

  it('updateServicio debe hacer PUT a /servicios/:id con los nuevos datos', async () => {
    const id = 42;
    const nuevosDatos = { nombre: 'Actualizado' };
    axiosInstance.put.mockResolvedValue({ data: { id, ...nuevosDatos } });

    const data = await updateServicio(id, nuevosDatos);
    expect(axiosInstance.put).toHaveBeenCalledWith(`/servicios/${id}`, nuevosDatos);
    expect(data).toEqual({ id, nombre: 'Actualizado' });
  });

  it('deleteServicio debe hacer DELETE a /servicios/:id', async () => {
    const id = 55;
    axiosInstance.delete.mockResolvedValue({ data: { success: true } });

    const data = await deleteServicio(id);
    expect(axiosInstance.delete).toHaveBeenCalledWith(`/servicios/${id}`);
    expect(data).toEqual({ success: true });
  });

  it('buscarServicios debe hacer GET a /servicios/search?q=...', async () => {
    const query = 'limpieza';
    axiosInstance.get.mockResolvedValue({ data: [{ id: 1, nombre: 'Limpieza general' }] });

    const data = await buscarServicios(query);
    expect(axiosInstance.get).toHaveBeenCalledWith(`/servicios/search?q=limpieza`);
    expect(data).toEqual([{ id: 1, nombre: 'Limpieza general' }]);
  });

  it('filtrarServicios debe hacer GET a /servicios/filter?status=...', async () => {
    const filtro = 'A';
    axiosInstance.get.mockResolvedValue({ data: [{ id: 1, estado: 'A' }] });

    const data = await filtrarServicios(filtro);
    expect(axiosInstance.get).toHaveBeenCalledWith(`/servicios/filter?status=A`);
    expect(data).toEqual([{ id: 1, estado: 'A' }]);
  });

  it('buscarServicios debe lanzar error si la solicitud falla', async () => {
    axiosInstance.get.mockRejectedValue(new Error('Falla de búsqueda'));

    await expect(buscarServicios('limpieza')).rejects.toThrow('Falla de búsqueda');
  });

  it('filtrarServicios debe lanzar error si la solicitud falla', async () => {
    axiosInstance.get.mockRejectedValue(new Error('Falla de filtro'));

    await expect(filtrarServicios('I')).rejects.toThrow('Falla de filtro');
  });
});
