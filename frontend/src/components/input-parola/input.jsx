import "./input.css"

export default function InputObraznicParola(props) {

    const { text, image, setThing } = props;


    const handleChange = (e) => {
        setThing(e.target.value);
    }
    return (
        <div className="input-wrapper">
            <img src={image} />
            <input type="password" placeholder={text} onChange={handleChange}></input>
        </div>
    )
}
