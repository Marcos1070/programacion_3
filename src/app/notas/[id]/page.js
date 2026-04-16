export default async function Nota({ params }) {

  const { id } = await params;

  return (
    <section>
      <h1>Nota {id}</h1>
      <p>Esta es la nota con ID: {id}</p>
    </section>
  );
}