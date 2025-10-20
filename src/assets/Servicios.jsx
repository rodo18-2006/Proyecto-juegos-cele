import { Container, Row, Col, Card } from "react-bootstrap";

function Servicios() {
  const servicios = [
    {
      titulo: "Desarrollo Web",
      texto: "Creamos sitios dinámicos y adaptativos.",
    },
    {
      titulo: "Diseño UI/UX",
      texto: "Interfaces modernas, intuitivas y atractivas.",
    },
    { titulo: "Soporte Técnico", texto: "Asistencia rápida y personalizada." },
  ];

  return (
    <Container className="mt-5">
      <h2 className="text-center text-primary mb-4">Nuestros Servicios</h2>
      <Row>
        {servicios.map((serv, i) => (
          <Col md={4} key={i}>
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title>{serv.titulo}</Card.Title>
                <Card.Text>{serv.texto}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Servicios;
