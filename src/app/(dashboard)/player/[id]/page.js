export default async function Player({ params }) {
  const { id } = await params;

  return <h1>Player ID: {id}</h1>;
}