import { useState } from 'react'
import './App.css'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import bgBoostDesktop from './images/bg-boost-desktop.svg';
import illustrationWorking from './images/illustration-working.svg';
import InputForm from './components/InputForm/InputForm';


function App() {

  const handleSubmitFromInput = (url) => {
    console.log(url)
  }

  return (
    <>
      <Container fluid className='hero-section' >
        <Row className='hero-row'>
          <Col className='hero-section-content' lg={6}>
            <h1>More than just shorter links</h1>
            <p>Build your brand's recognition and get detailed insights on how your links are performing.</p>
            <Button>Get Started</Button>
          </Col>
          <Col className='hero-section-image' lg={6}>
            <Image className='hero-image' src={illustrationWorking} />
          </Col>
        </Row>
      </Container>
      <Container fluid className='main-section'>
        <InputForm onSubmit={handleSubmitFromInput} />
      </Container>
      <Container fluid className='footer' >
        <Image className='footer-image' src={bgBoostDesktop} />
      </Container>

    </>
  )
}

export default App
