import styled from "styled-components";
//import './App.css'
import BookDisplay from "./components/BookDisplay.tsx"
import {useEffect, useState} from "react";
import type {Book} from "./interfaces/Book.ts";
export default function App() {
    const [data, setData]  = useState<Book[]>([]);
    useEffect(()=> {
    async function fetchData(): Promise<void>{
        const rawData = await fetch("https://openlibrary.org/search.json?q=the+lord+of+the+rings")
        const json = await rawData.json();
        const results: Book[] = json.docs;
        setData(results);
    }
    fetchData()
        .then(() => console.log("Data fetched successfully!"))
        .catch((e: Error) => console.log("There was n error" + e));

    }, [data.length]);

    const ParentDiv=styled.div`
        width: 80vw;
        margin: auto;
        border: 5px rgba(34, 34, 59, 0.85) solid;
        
    `;

    const AllCodesDiv = styled.div`
    display: flex;
    flex-flow: column;
    background-color: rgba(127, 138, 225, 0.26);
        color: darkred;
    `;
    const HStyle = styled.h1`
        margin: auto;
        padding: 5%;
    `;


    return (
    <ParentDiv>
        <AllCodesDiv>
            <HStyle>Open Library Display</HStyle>
        </AllCodesDiv>
        <BookDisplay data={data}/>
    </ParentDiv>
    );
}


