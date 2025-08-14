import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';

export default function LinksList ({links}) {
    const [clipBoard, setClipBoard] = useState('');

    //saving to clipboard, setting a state for the link to change the text of the button that's link been copied
    const handleSaveToClipboard = async (link) => {
        try {
            await window.navigator.clipboard.writeText(link);
            setClipBoard(link);
        } catch(error){
            alert(`Can not copy to clipboard: ${error.message}`)
            console.log(error.message)
        }
    }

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
            {/**I'm using a function that gives the same shortned link to all the long ones so all the buttons turn to Copied! for now
             * It'll be alr when real API calls happen
             */}
            <Button onClick={() => handleSaveToClipboard(link.short)}>{link.short === clipBoard ? 'Copied!' : 'Copy!'}</Button>
            </Col>
        </Row>
    )

    return(
        <Container className='scrollable-list'>
            {linkList}
        </Container>
    )
}