import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import './InputForm.css' 


export default function InputForm({onSubmit}) {
    const [inputValue, setInputValue] = useState('');
    const [invalidURL, setInvalidURL] = useState(false)

    const handleChange = (event) => {
        setInputValue(event.target.value)
        if(event.target.value === '') {
            setInvalidURL(false)
        }
    }

    const handleSubmitLink = () => {
        const newURL = inputValue;
        if(URL.canParse(newURL)){
            onSubmit(newURL)
            setInputValue('');
        } else {
            setInvalidURL(true);
        }

    }

    return (
        <Container className='input-form'>
            <Row>
                <Col lg={9}>
            <input value={inputValue} type='text' placeholder="Shorten a link here" onChange={handleChange} />
            {invalidURL && <p style={{color: 'red'}}>Invalid URL</p>}
            </Col>
            <Col lg={3}>
            <Button onClick={handleSubmitLink}>Shorten It!</Button>
            </Col>
            </Row>
        </Container>
    )
}