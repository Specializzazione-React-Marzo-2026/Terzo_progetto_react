import { useState } from 'react'
import Lista_cit from './assets/Components/Lista_cit'
import Form from './assets/Components/Form'

import './App.css'


export default function App() {

const [citazione, setCitazione] = useState([

  { 
    autore: "Alessandro Piazza",
    cit:"Mi piace molto One piece, è il mio manga preferito"
  },
  { 
    autore: "Francesco Girgenti",
    cit:"Preferisco Attacco dei giganti, l'anime poi è il mio top"
  }
])


  return (
    <>
  
    <Form setCitazione={setCitazione} citazione={citazione} />
    <Lista_cit citazione={citazione} setCitazione={setCitazione} />

    </>
  )
}