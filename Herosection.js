import { Container, Row, Col } from "react-bootstrap";


function HeroSection() {
  return (
    <div className="hero  ">
    <Container>
            <Row>
                <Col md={6}>
                    <h1>this is left </h1>

                </Col>
                <Col md={6}>
                       <img
                src="/dog.png"
             
                className=""
                alt="My Brand Logo"
              />

                </Col>

            </Row>

        </Container>

    </div>
   
    
   
  );
}

export default HeroSection;
