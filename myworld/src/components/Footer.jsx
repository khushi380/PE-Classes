export default function Footer(props){
    
    return(
        <footer>
            <p>{props.year[0]}      {props.company.estdyear}</p>
        </footer>
    )
}

//Props is a keywords not fixed, we also use anyword instead of props