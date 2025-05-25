import Form from 'react-bootstrap/Form';
import Loading from "../Loading/Loading.jsx";
import Profile from "./Profile.jsx"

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
    <div className="w-80 ps-4 bg-light rounded shadow-sm mb-5">
      <Form
        style={{
          border: 'none',
          boxShadow: 'none',
          background: 'transparent',
          width: '100%'
        }}
      >
        <Form.Label className="fw-bold fs-3">Mi Cuenta</Form.Label>

        <Form.Group className="mb-3" controlId="formBasicName1">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            required
            type="text"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName2">
          <Form.Label>Segundo nombre</Form.Label>
          <Form.Control
            type="text"
            value={middleName}
            onChange={(e) => {
              setMiddleName(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group controlId="formLastName1">
          <Form.Label>Primer Apellido</Form.Label>
          <Form.Control
            required
            type="text"
            value={lastName1}
            onChange={(e) => {
              setLastName1(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group controlId="formLastName2">
          <Form.Label>Segundo Apellido</Form.Label>
          <Form.Control
            type="text"
            value={lastName2}
            onChange={(e) => {
              setLastName2(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Correo electrónico registrado</Form.Label>
          <Form.Control
            required
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formId">
          <Form.Label>Documento de identidad</Form.Label>
          <Form.Control
            required
            type="text"
            pattern="[\d]{9}"
            value={documentId}
            onChange={(e) => {
              setDocumentId(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formTel">
          <Form.Label>Número telefónico</Form.Label>
          <Form.Control
            required
            type="tel"
            pattern="[\d]{8}"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formBirth">
          <Form.Label>Fecha de nacimiento</Form.Label>
          <Form.Control
            required
            type="text"
            pattern="\d{2}-\d{2}-\d{4}"
            value={birthDate}
            onChange={(e) => {
              setBirthDate(e.target.value);
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Dirección de residencia</Form.Label>
          <Form.Control
            required
            type="text"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              setErrorMessage('');
            }}
            disabled={true}
          />
        </Form.Group>

        {loading && <Loading />}

        {errorMessage && (
          <div className="alert alert-danger text-center p-2 mb-3 mt-3" role="alert">
            {errorMessage}
          </div>
        )}

      </Form>
    </div>
  );
}

export default ProfileInfo;