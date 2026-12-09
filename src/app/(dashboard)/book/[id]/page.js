export default async function Book({ params }) {
  const { id } = await params;

  return <h1>Book ID: {id}</h1>;
}