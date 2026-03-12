import React, { useEffect, useState } from "react";

export const Example: React.FC = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState(0);

  useEffect(() => {
    console.log("Pierwszy render komponentu")
  }, [])

  useEffect(() => {
    console.log("Zmiana nazwy: ", name)
  }, [name])

  useEffect(() => {
    console.log("Zmiana liczby: ", number)
  }, [number])

  useEffect(() => {
    console.log("Zmiana nazwy lub liczby")
  }, [name, number])

  return <>
    <div>
      <label htmlFor='name-input'>Nazwa</label>
      <input id="name-input" value={name} onChange={(e) => setName(e.target.value)} />
    </div>
    <div>
      <div>Aktualna liczba {number}</div>
      <button onClick={() => setNumber(number + 1)}>+1</button>
      <button onClick={() => setNumber(number - 1)}>-1</button>
    </div>
  </>
}