import logoImage from "../assets/react-core-concepts.png";
export default function Header() {
  // let coreContent = ["Fundamental", "Core", "Cruial"];
  //   function getRamdonInt(max) {
  //     return Math.floor(Math.random() * (max + 1));
  //   }
  //   let RanWords = coreContent[getRamdonInt(2)];
  return (
    <header>
      <img src={logoImage} alt="Stylized atom" />
      <h1>React</h1>
      <p>
        Fundamental React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  );
}
