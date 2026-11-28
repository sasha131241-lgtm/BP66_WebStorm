function EventExample() {
    function handleClick(event) {
        console.log("Тип события:", event.type);
        console.log("Элемент currentTarget :", event.currentTarget);
        console.log("Элемент Target :", event.target);
    }


    return (<div>
        <button onClick={handleClick}>Нажми <span>меня</span></button></div>
    )
}

export default EventExample;