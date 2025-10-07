import { useState, useEffect, useRef, useCallback } from "react"
function App() {
  const [length, setLength] = useState(9);
  const [counter,setCounter]=useState(0);
  const [password, setPassword] = useState('')
  const [allowedNumber, setAllowedNumber] = useState(false);
  const [allowedcharacter, setAllowedCharacter] = useState(false);
  const passwordRef = useRef(null)
  const generatePassword = useCallback(() => {
    let pass = '';
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (allowedNumber) str += "0123456789";
    if (allowedcharacter) str += '!@#$%^&*()<>?/';
    for (let i = 1; i <= length; i++) {
      let char = str.charAt(Math.floor(Math.random() * str.length + 1));
      pass += char;
    }
    setPassword(pass)
  })
 
  useEffect(generatePassword, [length, allowedNumber,counter, allowedcharacter])
  const copyText = () => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
    alert(`Copied Password: ${password}`)
  }

  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", width: "100%" }} >
        <div style={{ backgroundColor: "grey", width: '50%', height: '200px', borderRadius: '30px', textAlign: "center" }}>
          <h1 style={{ color: "white" }}>Password Generator</h1>
          <input type="text" className='passText' name="password" id="password"
            ref={passwordRef}
            style={{ fontSize: '20px', paddingLeft: '10px', borderRadius: "20px 0px 0px 20px", marginRight: "0px" }} value={password} readOnly />
          <button style={{ backgroundColor: "green", fontSize: '20px', color: "white", cursor: "pointer", borderRadius: "0px 20px 20px 0px", marginLeft: '0px' }}
            onClick={copyText}
          >Copy</button>
          <br></br>
          <input
            type="range"
            name="range"
            id=""
            min={5}
            max={25}
            value={length}
            style={{ cursor: "pointer" }}

            onChange={(e) => {
              console.log(e);
              setLength(e.target.value)
            }}
          />
          <label htmlFor="range">Length:{length}</label>
          <input type="checkbox" name="number"
            onChange={() => { setAllowedNumber((prev) => !prev) }}
            id="" />
          <label htmlFor="number">Number</label>
          <input type="checkbox" name="character"
            onChange={() => { setAllowedCharacter((prev) => !prev) }}
            id="" />
          <label htmlFor="character">Character</label>
          <br></br>
          <button style={{ backgroundColor: "#7e357eff", fontSize: '20px', color: "white", cursor: "pointer", borderRadius: "20px 20px 20px 20px", marginLeft: '0px' }}
            onClick={()=>setCounter(counter+1)}>Regenerate</button>
        </div>



      </div>
      <style>
        {`
    input::selection {
      background: #ff9800;
      color: white;
    }
  `}
      </style>
    </>

  )
}

export default App;
