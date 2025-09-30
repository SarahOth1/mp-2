import styled from "styled-components";
import type {Book} from "../interfaces/Book.ts";

const AllCodesDiv = styled.div`
    display: flex;
    flex-flow: column;
    margin: auto;
    background-color: rgba(127, 138, 225, 0.26);
`;

const SingleCodeDiv=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1% auto;
    background-color: rgba(225, 204, 221, 0.8);
    border: 3px darkred solid;
    border-radius: 20%;
    font: oblique normal bold calc(2px + 1vw) "Roboto Slab", serif;
    text-align: center;
`;
const YearStyle = styled.h4 `
    font: oblique normal bold calc(2px + 1vw) "Roboto Slab", serif;
`;
export default function BookDisplay(props: {data: Book[]}) {
    return (
    <AllCodesDiv>
        {
        props.data.map((book: Book) =>
        <SingleCodeDiv>
            <h2>{book.title} </h2>
            <h4>({book.edition_count}){book.edition_count === 1 ? "st" : book.edition_count === 2 ? "nd" : book.edition_count === 3 ? "rd" : "th"} edition</h4>
            <YearStyle>First published in {book.first_publish_year}</YearStyle>
            <p>{book.has_fulltext  ? "Full text available" : "Full text not available"}</p>
        {/*<img src={statusCode.imageUrl} alt={`image of ${statusCode.num} cat.`} />*/}
        </SingleCodeDiv>
        )
        }
    </AllCodesDiv>
    )
}