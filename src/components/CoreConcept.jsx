export default function CoreConcept({ image, title, description }) {
  return (
    <>
      <img src={image} alt="" />
      <h3>{title}</h3>
      <p>{description}</p>
    </>
  );
}
