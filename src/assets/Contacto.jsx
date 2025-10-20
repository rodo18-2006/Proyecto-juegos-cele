import { Container, Form, Button } from "react-bootstrap";

function Contacto() {
  return (
    <Container className="mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="text-center text-primary mb-4">Contacto</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" placeholder="Tu nombre" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="tu@email.com" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Mensaje</Form.Label>
          <Form.Control as="textarea" rows={3} placeholder="Tu mensaje..." />
        </Form.Group>
        <Button variant="primary" type="submit" className="w-100">
          Enviar
        </Button>
      </Form>
    </Container>
  );
}

export default Contacto;
