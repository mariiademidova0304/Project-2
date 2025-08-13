import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

export default function LinksList ({links}) {

    //mapping over the array of links that are going to be passed from the parent
    const linkList = links.map(link =>
        <Row key={link.long}>
            <Col lg={7}>
            <p>{link.long}</p>
            </Col>
            <Col lg={3} className="text-end">
            <p>{link.short}</p>
            </Col>
            <Col lg={2}>
            <Button>Copy!</Button>
            </Col>
        </Row>
    )

    return(
        <Container className='scrollable-list'>
            {linkList}
        </Container>
    )
}