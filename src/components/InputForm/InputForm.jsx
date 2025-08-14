import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import './InputForm.css' 


export default function InputForm({onSubmit}) {
    const [inputValue, setInputValue] = useState('');
    //setting state to show a validation message of not URL format
    const [invalidURL, setInvalidURL] = useState(false);
    const [emptyInput, setEmptyInput] = useState(false);

    const handleBlur = (event) => {
        if((event.target.value).trim() === ''){
            setEmptyInput(true);
        } else{
            setEmptyInput(false);
        }
    }
    //saving state on input change
    const handleChange = (event) => {
        setInputValue(event.target.value)
        if((event.target.value).trim() === '') {
            //clearing url-error if input is cleared
            setInvalidURL(false)
        }
    }
    //sending a link up to parent in a function, clearing input or displaying error message
    const handleSubmitLink = () => {
        const newURL = inputValue;
        if(URL.canParse(newURL)){
            //sending link to parent via function
            onSubmit(newURL);
        } else {
            //setting an error message if the input is not a valid url
            setInvalidURL(true);
        }

    }

    return (
        <Container className='input-form'>
            <Row>
                <Col lg={9}>
            <input value={inputValue} type='text' placeholder="Shorten a link here" onChange={handleChange} onBlur={handleBlur}/>
            {invalidURL && <p style={{color: 'red'}}>Invalid URL</p>}
            {emptyInput && <p style={{color: 'red'}}>Please, add a Link!</p>}
            </Col>
            <Col lg={3}>
            <Button onClick={handleSubmitLink}>Shorten It!</Button>
            </Col>
            </Row>
        </Container>
    )
}