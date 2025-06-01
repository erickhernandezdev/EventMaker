import Form from 'react-bootstrap/Form';
import Loading from "../Loading/Loading.jsx";

function ProfileInfo({ profile, errorMessage, loading }) {
  const {
    firstName,
    email,
    middleName,
    lastName1,
    lastName2,
    documentId,
    phone,
    birthDate,
    address,
  } = profile;

  return (
    <div className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <Form style={{ border: 'none', boxShadow: 'none', background: 'transparent', width: '100%', padding: 0 }}>
        <Form.Label className="fw-bold fs-3">Mi Cuenta</Form.Label>

        <Form.Group className="mb-3" controlId="formBasicName1">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text"
            value={firstName}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName2">
          <Form.Label>Segundo nombre</Form.Label>
          <Form.Control
            type="text"
            value={middleName}
            disabled={true}
          />
        </Form.Group>

        <Form.Group controlId="formLastName1">
          <Form.Label>Primer Apellido</Form.Label>
          <Form.Control
            type="text"
            value={lastName1}
            disabled={true}
          />
        </Form.Group>

        <Form.Group controlId="formLastName2">
          <Form.Label>Segundo Apellido</Form.Label>
          <Form.Control
            type="text"
            value={lastName2}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Correo electrónico registrado</Form.Label>
          <Form.Control
            type="email"
            value={email}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formId">
          <Form.Label>Documento de identidad</Form.Label>
          <Form.Control
            type="text"
            value={documentId}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formTel">
          <Form.Label>Número telefónico</Form.Label>
          <Form.Control
            type="tel"
            value={phone}
            disabled={true}
          />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formBirth">
          <Form.Label>Fecha de nacimiento</Form.Label>
          <Form.Control
            type="text"
            value={birthDate}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Dirección de residencia</Form.Label>
          <Form.Control
            type="text"
            value={address}
            disabled={true}
          />
        </Form.Group>
        {/* Mensajes de error */}
        {errorMessage && (
          <div className="alert alert-danger text-center pt-2 pb-2 mt-3" role="alert">
            {errorMessage}
          </div>
        )}
        {/* "Spinner" */}
        {loading && <Loading />}
      </Form>
    </div>
  );
}

export default ProfileInfo;