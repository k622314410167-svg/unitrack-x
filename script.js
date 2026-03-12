let historyList = []

let shipments = {

MSKU1234567:{
origin:"Shanghai",
destination:"Los Angeles",
status:"In Transit",
eta:"2026-04-02",
progress:70,
delay:true,
lat:20,
lon:-140
},

MSCU9998888:{
origin:"Busan",
destination:"Rotterdam",
status:"Loaded",
eta:"2026-03-28",
progress:40,
delay:false,
lat:35,
lon:120
}

}

function detectCarrier(container){

let prefix = container.substring(0,4)

let carriers = {

MSKU:"Maersk",
MSCU:"MSC",
CMAU:"CMA CGM",
EGLV:"Evergreen",
HLCU:"Hapag-Lloyd"

}

return carriers[prefix] || "Unknown Carrier"

}

function trackShipment(){

let number =
document.getElementById("trackingNumber").value

let shipment = shipments[number]

if(!shipment){

alert("Tracking number not found (demo mode)")
return

}

let carrier = detectCarrier(number)

renderDashboard(shipment,carrier,number)

renderTimeline()

renderMap(shipment)

addHistory(number)

if(shipment.delay){

alert("⚠ Shipment Delay Detected")

}

}

function renderDashboard(s,carrier,number){

let dash =
document.getElementById("shipmentDashboard")

dash.innerHTML=`

<div class="card">

<h3>Shipment Overview</h3>

<div class="grid">

<div>
<div class="label">Carrier</div>
<div class="value">${carrier}</div>
</div>

<div>
<div class="label">Container</div>
<div class="value">${number}</div>
</div>

<div>
<div class="label">Status</div>
<div class="value">${s.status}</div>
</div>

<div>
<div class="label">Origin</div>
<div class="value">${s.origin}</div>
</div>

<div>
<div class="label">Destination</div>
<div class="value">${s.destination}</div>
</div>

<div>
<div class="label">ETA</div>
<div class="value">${s.eta}</div>
</div>

</div>

<div class="progress">

<div class="progress-bar"
style="width:${s.progress}%"></div>

</div>

</div>

`

}

function renderTimeline(){

let steps = [

"Booking Confirmed",
"Container Loaded",
"Vessel Departed",
"In Transit",
"Arrived"

]

let html=""

steps.forEach(step=>{

html+=`<div class="step">${step}</div>`

})

document.getElementById("timeline").innerHTML=html

}

function renderMap(s){

let mapHTML = `

<div class="card">

<h3>Container Location</h3>

<iframe
width="100%"
height="300"
src="https://maps.google.com/maps?q=${s.lat},${s.lon}&z=4&output=embed">
</iframe>

</div>

`

document.getElementById("timeline").innerHTML += mapHTML

}

function addHistory(number){

historyList.push(number)

let html="<h3>Search History</h3>"

historyList.forEach(i=>{

html+=`<div class="history-item">${i}</div>`

})

document.getElementById("history").innerHTML=html

}