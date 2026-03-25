export default function Cit({ cit, setCitazione, index }) {
  const delete_cit = () => {
    if (window.confirm("Sei sicuro di voler eliminare questa citazione?")) {
      setCitazione((prev) => prev.filter((c) => c !== cit));
    }
  };

  const dark_mode = () => {
    const card = document.querySelector(`#card-${index}`);
    if (card.classList.contains("bg-dark")) {
      card.classList.toggle("bg-dark");
      card.classList.toggle("text-white");
    } else {
      card.classList.toggle("bg-dark");
      card.classList.toggle("text-white");
    }
  };

  return (
    <>
      <div className="card m-3 col-12 col-md-5 col-lg-3">
        <div className="card-body" id={`card-${index}`}>
          <h5 className="card-title">{cit.autore}</h5>
          <p className="card-text">{cit.cit}</p>
          <button className="btn btn-danger mx-2" onClick={delete_cit}>
            Elimina
          </button>
          <button className="btn btn-secondary mx-2" onClick={dark_mode}>
            Dark Mode
          </button>
        </div>
      </div>
    </>
  );
}
