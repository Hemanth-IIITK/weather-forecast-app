let btn = document.getElementById("search");

btn.addEventListener("click", async () => {

   let city = document.getElementById("1").value;
    let forecast=document.getElementById("weather");
    forecast.innerHTML=" ";
    suggestions.innerHTML="";
    let URL = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7`;

    let current = document.getElementById("current");
    let Location = document.getElementById("Location");

    let res = await fetch(URL);
    let used = await res.json();
    console.log(used);
    

if (used.error) {
    current.innerHTML = `<p style="color:red;">${used.error.message}</p>`;
    Location.innerHTML = "";
    forecast.innerHTML = "";
    return;
}
        
    current.innerHTML = `<p> Temperature: ${used.current.temp_c}°C</p>
    <p>FeelsLike: ${used.current.feelslike_c}°C</p>
    <p>Humidity: ${used.current.humidity}%</p>
    <p>Condition: ${used.current.condition.text}</p>
    <p>Pressure: ${used.current.pressure_mb} mb</p>
    <p>WindSpeed: ${used.current.wind_kph} kph</p>`;
    Location.innerHTML=`<p>Country:${used.location.country}</p><p>City:${used.location.name}</p>`
    
    const days=["Sun","Mon","Tues","Wed","Thurs","Fri","Sat"];
    for(let i=0;i<used.forecast.forecastday.length;i++)
    {
        let oneDay=used.forecast.forecastday[i];
        let date=new Date(oneDay.date);
        let dayName=days[date.getDay()];
        let icon="https:"+oneDay.day.condition.icon;
         forecast.innerHTML += `
        <div class="forecast">
            <strong>${dayName}</strong><br>

            <img src="${icon}" alt="weather icon"><br>

            ${oneDay.day.maxtemp_c}°C /
            ${oneDay.day.mintemp_c}°C<br>

            ${oneDay.day.condition.text}
        </div>
    `;
    }
    suggestions.innerHTML="";
});

let input = document.getElementById("1");
let suggestions=document.getElementById("container");

input.addEventListener("input",async ()=>
{let city = document.getElementById("1").value;
    if(city=="")
    {
        suggestions.innerHTML="";
        return;
    }
     let URL = `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${city}`;
     let result=await fetch(URL);
     let places= await result.json();
     
     suggestions.innerHTML="";
     for(let i=0;i<places.length;i++)
     {
        let div = document.createElement("div");
     div.className = "suggestions";

      div.innerHTML = `${places[i].name}, ${places[i].region}, ${places[i].country}`;

 div.addEventListener("click", () => {
    input.value = `${places[i].name}, ${places[i].region}, ${places[i].country}`;
    input.focus();          
    
});
  suggestions.appendChild(div);
     }



})
console.log(input);
input.addEventListener("keydown", (event) => {
    
     if (event.key === "Enter") {
        
        btn.click();
    }
});