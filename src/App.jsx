import { useState } from 'react'
import './App.css'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import bgBoostDesktop from './images/bg-boost-desktop.svg';
import illustrationWorking from './images/illustration-working.svg';


function App() {
  

  return (
    <>
    <Container fluid className='hero-section' >
    <Row>
      <Col>
      <h1>More than just shorter links</h1>
      <p>Build your brand's recognition and get detailed insights on how your links are performing.</p>
      <Button>Get Started</Button>
      </Col>
      <Col>
      <Image src={illustrationWorking}/>
      </Col>
    </Row>
    </Container>
    <Container fluid className='main-section'>

    </Container>
    <Container fluid className='footer' >
      <Image className='footer-image' src={bgBoostDesktop} />
    </Container>
      
    </>
  )
}

export default App
