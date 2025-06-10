import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import "./ViewAdminModal.css"

function ViewAdminModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>
                    {entity.ID_ROL_USUARIO === 'A'
                        ? 'Detalles del Administrador'
                        : entity.ID_ROL_USUARIO === 'C'
                            ? 'Detalles del Cliente'
                            : 'Detalles'}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="admin-details">
                    {/* Sección de información básica */}
                    <div className="detail-section">
                        <h5>Información Personal</h5>
                        <p><strong>Nombre completo:</strong> {entity.PRIMER_NOMBRE} {entity.SEGUNDO_NOMBRE} {entity.PRIMER_APELLIDO} {entity.SEGUNDO_APELLIDO}</p>
                        <p><strong>Documento de identidad:</strong> {entity.DOCUMENTO_IDENTIDAD}</p>
                        <p><strong>Fecha de nacimiento:</strong> {new Date(entity.FECHA_NACIMIENTO).toLocaleDateString()}</p>
                    </div>

                    {/* Sección de contacto */}
                    <div className="detail-section">
                        <h5>Contacto</h5>
                        <p><strong>Correo electrónico:</strong> {entity.CORREO_ELECTRONICO}</p>
                        <p><strong>Teléfono:</strong> {entity.TELEFONO_CONTACTO}</p>
                        <p><strong>Dirección:</strong> {entity.DIRECCION_RESIDENCIA}</p>
                    </div>

                    {/* Sección de cuenta */}
                    <div className="detail-section">
                        <h5>Información de Cuenta</h5>
                        <p><strong>Estado:</strong> {entity.ESTADO === 'A' ? 'Activo' : 'Inactivo'}</p>
                        <p><strong>Rol:</strong> {entity.ID_ROL_USUARIO === 'A' ? 'Administrador' : 'Cliente'}</p>
                        <p><strong>Fecha de registro:</strong> {new Date(entity.FECHA_REGISTRO).toLocaleString()}</p>
                    </div>

                    {/* Nota sobre la contraseña (seguridad) */}
                    <div className="security-note">
                        <small className="text-muted">
                            La contraseña no se muestra por seguridad.
                        </small>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default ViewAdminModal;
