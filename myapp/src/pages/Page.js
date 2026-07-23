import Blueprint from "../templates/Blueprint.js";
import Card from "../organisms/Card.js";
export default function Page() {
    return (
        <>
            <Blueprint name="Jaga!👋" />
            <Card />
            <Card />
            <Card />
            <Card />
        </>
    );
}