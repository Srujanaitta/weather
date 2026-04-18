document.querySelector('form').addEventListener('submit',(e)=>{
    e.preventDefault();
    //step-1:
    let cityinfo=document.getElementById('cityname').value;
    //alert(cityinfo)
    let weatherApikey="548684b39f937e1bca9f44a5e593d44c"
    //step-2
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityinfo}&appid=${weatherApikey}&units=metric`)
    .then((a)=>{
        console.log(a);
        let city=a.data.name;
        let temperature=a.data.main.temp;
        let description=a.data.weather[0].description;
          document.getElementById("result").innerHTML = `
        City : ${city} <br>
        Description : ${description} <br>
        Temperature : ${temperature} °C
        `;
          

        
    })
    .catch(()=>{
        alert('Enter valid city name')
    })

})