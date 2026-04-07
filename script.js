let submit = document.getElementById('submit');
let cityinput = document.getElementById('cityinput');


submit.addEventListener('submit', async (e)=>{
    // consle.log(e)
    e.preventDefault();
    console.log(cityinput.value)


  try {
    const response = await axios.get(`http://api.weatherapi.com/v1/current.json?key=37c91184ecd14bb88f1143227260704&q=${cityinput.value}`);
    console.log(response);

    let weatherdata = response.data;
    document.getElementById('temp').innerText = weatherdata.current.temp_c



  } catch (error) {
    console.error(error);
  }
}







)