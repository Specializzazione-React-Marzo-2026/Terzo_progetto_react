import Cit from "./Cit";

export default function Lista_cit({ citazione, setCitazione }) {
  return (
    <section className="container-fluid">
      <article className="d-flex justify-content-center text-center mt-5 row">
        <h1>Lista Citazioni</h1>
        <div className="d-flex justify-content-center flex-wrap mt-5 align-items-center">
          {citazione.map((cit, index) => {
            return <Cit key={index} cit={cit} setCitazione={setCitazione} index={index} />;
          })}
        </div>
      </article>
    </section>
  );
}
