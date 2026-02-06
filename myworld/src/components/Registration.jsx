export default function Registration(){
    return(
        <>
        <form action="onSubmit">
            <label class="Reg">Form</label>
            <input type="text" placeholder="Provide your name"></input>
            <input type="email"placeholder="Enter your email"></input>
            <input type="text" placeholder="Contact no."></input>
            

        </form>
        </>
    )
}

//Passing the arguments from one component to another is called promp