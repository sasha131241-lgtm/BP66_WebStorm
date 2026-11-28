function HelloButton() {
//     function sayHello(){
//         console.log('Hello React')
//     }
//
//     return (<button onClick={sayHello}>Нажми меня</button>
//     );
// }

    return (
        <button onClick = {() => {
            console.log("HelloButton");
        }}>Нажми меня</button>
    )
}
export default HelloButton;