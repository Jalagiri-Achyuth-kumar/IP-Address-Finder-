const btn=document.getElementById("btn")
btn.addEventListener("click",()=>{
    const result=document.getElementById("result")
    result.innerHTML="<h2> Fetching Data...... <h2>"

    fetch("https://ipinfo.io/json?token=caea44c0156588")
    .then(x=>x.json())
    .then(data=>{
        let loc=data.loc.split(",")
       result.innerHTML= `<h3> ${data.city}, ${data.region},  ${data.country}</h3>
        <p>📍<b>IP Address:</b> ${data.ip}</p>
        <p>⌛<b>Time Zone:</b> ${data.timezone}</p>
        <p><b>Postal:    </b>${data.postal}</p>
        <p><b>Latitude: </b>${loc[0]}</p>
        <p><b>Longitude: </b>${loc[1]}</p>
  

        `
    })
    .catch(err=>console.log(err))
})