import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function LinksList ({links}) {

    //mapping over the array of links that are going to be passed from the parent
    const linkList = links.map(link =>
        <Row>
            <Col>
            </Col>
            <Col>
            </Col>
            <Col>
            </Col>
        </Row>
    )

    return(
        <Container>

        </Container>
    )
}