import './Welcome_image.css';

export default function Welcome({backgroundImage}) {
  return (
    <section id="Welcome_image">
      <div
        className="content"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></div>
    </section>
  );
}
