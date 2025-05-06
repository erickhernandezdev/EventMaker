import sala1 from "../../assets/imgs/sala1.jpg";

function Card() {
    return(
        <div className="card">
            <img src={sala1} alt="sala image" />
            <h2>Sala #1</h2>
            <p> Esta sala cuenta con mucho espacio. Es amplia.</p>
        </div>
    );
}

export default Card