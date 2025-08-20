
const quoteApi = "https://zenquotes.io/api/quotes";
const corsProxy = "https://cors-anywhere.herokuapp.com/";


function QuoteMachine() {
    const [data, setData] = React.useState([]);
    const [index, setIndex] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
        async function getData(db) {
            try {
                const response = await fetch(db);
                if (!response.ok) {
                    throw new Error(`Erreur lors de la récupération des données`);
                }
                const result = await response.json();
                setData(result);
                if (result.length > 0) {
                    const initialIndex = Math.floor(Math.random() * result.length);
                    setIndex(initialIndex);
                }
            } catch (error) {
                setError(error.message);
                console.error("Error type:", error.name);
                console.error("Error message:", error.message);
                console.error("Error stack:", error.stack);
            } finally {
                setLoading(false);
            }
        };
        getData(corsProxy + quoteApi);
    }, []);

    const currentElement = data.length > 0 && index !== null ? data[index] : null;

    function handleNewQuote() {
        setIndex(Math.floor(Math.random() * data.length));
    }

    if (loading) {
        return <p>Loading some quotes...</p>;
    } else if (error) {
        return <p>Error: {error}</p>;
    } else {
        return (
            <div className="container d-flex flex-column justify-content-center align-content-center" id="quote-box">
                <h1>The Machine of quotes</h1>
                <p id="text">
                    {currentElement["q"]}
                </p>
                <p id="author">
                    {currentElement["a"]}
                </p>
                <button className="btn btn-primary" id="new-quote" onClick={handleNewQuote}>
                    New Quote
                </button>
                <a id="tweet-quote" href="twitter.com/intent/tweet" target="_blank">
                    <i className="bi bi-twitter"></i>
                </a>
            </div>
        );
    }
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<QuoteMachine />);
