import { useState } from "react";

export default function Form({ setCitazione, citazione }) {
  const [cit_input, setCit_input] = useState("");
  const [autore_input, setAutore_input] = useState("");

  const handleChange_cit = (e) => {
    return setCit_input(e.target.value);
  };

  const handleChange_autore = (e) => {
    return setAutore_input(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cit_input && autore_input) {
      setCitazione((prev) => [...prev, { cit: cit_input, autore: autore_input }]);
      setCit_input("");
      setAutore_input("");
    } else {
      alert("Per favore, compila entrambi i campi.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex flex-column align-items-center mt-5"
    >
      <label htmlFor="autore " className="my-3">
        {" "}
        Autore{" "}
      </label>
      <input
        type="text"
        id="autore"
        name="autore"
        placeholder="Inserisci autore"
        className="mb-3 form-control w-50"
        onChange={handleChange_autore}
        value={autore_input}
      />
      <label htmlFor="cit" className="my-3">
        {" "}
        Citazione{" "}
      </label>

      <input
        type="text"
        id="cit"
        name="cit"
        placeholder="Inserisci citazione"
        className="mb-3 form-control w-50"
        onChange={handleChange_cit}
        value={cit_input}
      />

      <button type="submit" className="btn btn-primary">
        Aggiungi Citazione
      </button>
    </form>
  );
}
