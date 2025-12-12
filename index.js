function convertAmount() {
     let amount = document.getElementById("amount").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;

    getConversion(amount, from, to);
 }

async function getConversion(amount, from, to) {
    const url = `https://currency-converter-pro1.p.rapidapi.com/convert?from=${from}&to=${to}&amount=${amount}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '32181fa26amshfdf6bc01817539ep1dfbc2jsn289f1fe0282b',
		'x-rapidapi-host': 'currency-converter-pro1.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response.ok){
        throw new Error("Something happened")
    }
	const result = await response.json();
	getConvertedAmount(result);
} catch (error) {
	console.error(error);
}
}
function getConvertedAmount(data) {
    let resultBox = document.getElementById("result");

    // API returns result in: data.result
    if (data.result !== undefined) {
        resultBox.innerHTML = `Converted Value: <b>${data.result}</b>`; //returns the converted amount
    } else {
        resultBox.innerHTML = "<span style='color: red;'>Invalid API response</span>";
        console.log("Full API response:", data);
    }
}
