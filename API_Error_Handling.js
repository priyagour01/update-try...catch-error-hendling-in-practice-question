async function getData() {
  try {
    let res = await fetch("https://wrong-url.com/data");

    if (!res.ok) {
      throw new Error("API Failed!");
    }

    let data = await res.json();
    document.getElementById("out3").innerText = JSON.stringify(data);
  } catch (err) {
    console.log(err.message);
    document.getElementById("out3").innerText =
      "Error: " + err.message;
  }
}

getData();