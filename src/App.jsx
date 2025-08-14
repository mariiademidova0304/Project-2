import { useEffect, useState } from 'react'
import './App.css'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import bgBoostDesktop from './images/bg-boost-desktop.svg';
import illustrationWorking from './images/illustration-working.svg';
import InputForm from './components/InputForm/InputForm';
import LinksList from './components/LinksList/LinksList';

function App() {
  //setting links to empty array if there're no links in local storage
  const [links, setLinks] = useState(JSON.parse(localStorage.getItem('links')) || []);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  //api calls work, but since i've only got 3 left, not doing them anymore, here's a function that returns a link to google instead

  const handleSubmitFromInput = (url) => {
    //checking if a link already exists so as not to send another request
    const existingLink = links.find(link => link.long === url)
    if (existingLink) {
      alert("Link has already been shortned and displayed in the list")
    } else {
      setLinks(prev =>
        [...prev, {
          long: url,
          short: 'https://www.google.com'
        }]
      )
    }
  }

  //saving to local storage
  useEffect(() => {
    localStorage.setItem('links', JSON.stringify(links))
  }, [links])

  /////////////////////////this is a working version of the api call//////////////////////
  // const handleSubmitFromInput = async (url) => {
  //   const existingLink = links.find(link => link.long === url)
  //   if (existingLink) {
  //     alert("Link has already been shortned and displayed in the list")
  //   } else {
  //     setError(null);
  //     setLoading(true);

  //     try {
  //       const response = await fetch('https://api-ssl.bitly.com/v4/shorten', {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //           'Authorization': 'Bearer 8ad37bcb65171d3e22114fdaa92e556303df0fa7'
  //         },
  //         body: JSON.stringify({
  //           "long_url": url
  //         })
  //       })

  //       if (!response.ok) {
  //         throw new Error(`Error: ${response.status}`)
  //       } else {
  //         const result = await response.json();
  //         setLinks(prev =>
  //           [...prev, {
  //             long: url,
  //             short: result.link
  //           }]
  //         )
  //       }
  //     } catch (error) {
  //       setError(error.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  // }

  return (
    <>
      <Container fluid className='hero-section' >
        <Container className='hero-container'>
          <Row className='hero-row'>
            <Col className='hero-section-content' lg={4}>
              <h1>More than just shorter links</h1>
              <p>Build your brand's recognition and get detailed insights on how your links are performing.</p>
              <Button>Get Started</Button>
            </Col>
            <Col className='hero-section-image' lg={{span: 3, offset:3}}>
              <Image className='hero-image' src={illustrationWorking} />
            </Col>
          </Row>
        </Container>
      </Container>
      <Container fluid className='main-section'>
        <InputForm onSubmit={handleSubmitFromInput} />
        <LinksList links={links} />
      </Container>
      <Container fluid className='footer' >
        <Image className='footer-image' src={bgBoostDesktop} />
      </Container>

    </>
  )
}

export default App
