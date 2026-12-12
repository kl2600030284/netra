function updateclock() {
    const clock = document.getElementById("clock");
    if (clock) {
        clock.innerHTML = new Date().toLocaleTimeString();
    }
}

updateclock();
setInterval(updateclock, 1000);

// =====================ROVER DATA===========================

const rovers =[
        {id:"R-01", zone:"FED",status:"Offline", battery:94, temp:32, distance:5.4},
        {id:"R-02", zone:"R&D",status:"Online", battery:78, temp:32, distance:2.4},
        {id:"R-03", zone:"ME Block",status:"Online", battery:88, temp:32, distance:9.4},
        {id:"R-05", zone:"CSE Block",status:"Online", battery:69, temp:38, distance:6.4},
        {id:"R-04", zone:"Indoor Stadium",status:"Offline", battery:15, temp:32, distance:3.4},
        {id:"R-06", zone:"Library",status:"Offline", battery:67, temp:28, distance:6.7},
];

// =====================Dashboard Update===========================

function updateDashboard(){
const online=rovers.filter(rover => rover.status==="Online").length;
const onlineCount=document.getElementById("online-count");
onlineCount.textContent = online + "/" + rovers.length;


const totalBattery=rovers.reduce((sum, rover)=>sum+rover.battery,0);
const average = totalBattery/rovers.length;
const averageBattery=document.getElementById("average-battery");
averageBattery.textContent=Math.round(average) + "%";

const alertCount = rovers.reduce((count,rover)=>{
    return count+
        (rover.battery < 20 ? 1 : 0 ) +
        (rover.temp > 35 ? 1 : 0 );
}, 0);
const alertElement=document.getElementById("alert-count");
alertElement.textContent=alertCount;

const totalDist=rovers.reduce((sum, rover)=>sum+rover.distance,0);
const averageDist =document.getElementById("distance-today");
averageDist.textContent=Math.round(totalDist) + "km";
};

updateDashboard();

// =====================Fleet Update===========================

function renderfleet(rovers){
    const fleetBody = document.getElementById("fleet-body");
    fleetBody.innerHTML = "";

    for(let rover of rovers){
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temp}°C</td>
            <td>${rover.distance}km</td>
        `;

        fleetBody.appendChild(row);
    };
}

renderfleet(rovers);

// =====================Search Functionality===========================

document.getElementById("rover-search").addEventListener("input", function(event){
    const searchTerm = event.target.value.toLowerCase();
    const filteredRovers = rovers.filter(rover => rover.id.toLowerCase().includes(searchTerm));
    renderfleet(filteredRovers);
});
