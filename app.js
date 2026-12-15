let pets = JSON.parse(localStorage.getItem("pets")) || [];
let records = JSON.parse(localStorage.getItem("records")) || [];
let schedules = JSON.parse(localStorage.getItem("schedules")) || [];
let weightLogs = JSON.parse(localStorage.getItem("weightLogs")) || [];

function saveData(){
    localStorage.setItem("pets",JSON.stringify(pets));
    localStorage.setItem("records",JSON.stringify(records));
    localStorage.setItem("schedules", JSON.stringify(schedules));
    localStorage.setItem("weightLogs", JSON.stringify(weightLogs));
}
function addPet(){
    const name =
        document.getElementById("name").value.trim();
    const age =
        document.getElementById("age").value;
    const type =
        document.getElementById("type").value;
    if(name === "" || age === ""){
        alert("모든 정보를 입력해주세요.");
        return;
    }
    pets.push({
        id: Date.now(),
        name,
        age,
        type
    });
    saveData();
    alert("반려동물이 등록되었습니다.");
    window.location.href = "index.html";
}
function renderPets(keyword = ""){
    const list =
        document.getElementById("petList");
    if(!list) return;
    list.innerHTML = "";
    const search = keyword.trim().toLowerCase();
    const filteredPets = pets.filter(pet =>
        pet.name.toLowerCase().includes(search) ||
        pet.type.toLowerCase().includes(search)
    );
    if(filteredPets.length === 0){
        list.innerHTML = "<p>검색 결과가 없습니다.</p>";
        return;
    }
    filteredPets.forEach(pet =>{
        list.innerHTML += `
        <div class="card">
            <h3>${pet.name}</h3>
            <p>종류 : ${pet.type}</p>
            <p>나이 : ${pet.age}세</p>
            <button onclick="editPet(${pet.id})">
                정보 수정
            </button>
            <button onclick="deletePet(${pet.id})">
                삭제하기
            </button>
        </div>
        `;
    });
}
function editPet(id){
    const pet = pets.find(p => p.id === id);
    if(!pet) return;
    const newName = prompt("새로운 이름을 입력하세요.", pet.name);
    if(newName === null) return;
    const newAge = prompt("새로운 나이를 입력하세요.", pet.age);
    if(newAge === null) return;
    const newType = prompt(
        "새로운 종류를 입력하세요.",
        pet.type
    );
    if(newType === null) return;
    if(newName.trim() === "" ||
       newAge.trim() === "" ||
       Number(newAge) < 0 ||
       !Number.isFinite(Number(newAge))){
        alert("올바른 정보를 입력해주세요.");
        return;
    }
    pet.name = newName.trim();
    pet.age = Number(newAge);
    pet.type = newType.trim();
    saveData();
    renderPets();
    alert("반려동물 정보가 수정되었습니다.");
}
function deletePet(id){
    const check = confirm("정말 삭제하시겠습니까?");
    if(!check) return;
    pets = pets.filter(pet => pet.id !== id);
    saveData();
    renderPets();
    alert("반려동물이 삭제되었습니다.");
}
function loadPetSelect(){
    const select =
        document.getElementById("petSelect");
    if(!select) return;
    pets.forEach(pet=>{
        select.innerHTML += `
        <option value="${pet.id}">
            ${pet.name}
        </option>
        `;
    });
}
function addRecord(){
    const petId =
        document.getElementById("petSelect").value;
    const meal =
        document.getElementById("meal").value;
    const activity =
        document.getElementById("activity").value.trim();
    if(petId === ""){
        alert("반려동물을 선택해주세요.");
        return;
    }
    if(activity === ""){
        alert("기록을 입력해주세요.");
        return;
    }
    const date =
    document.getElementById("recordDate").value;
    if(date === ""){
        alert("날짜를 선택해주세요.");
        return;
    }
    records.push({
        petId,
        meal,
        activity,
    });
    saveData();
    alert("기록이 저장되었습니다.");
    window.location.href = "index.html";
}
function renderRecords(){
    const area =
        document.getElementById("recordList");
    if(!area) return;
    area.innerHTML = "";
    records.forEach(record=>{
        const pet =
            pets.find(
                p=>p.id == record.petId
            );
        area.innerHTML += `
        <div class="card">
            <h3>${pet ? pet.name : "삭제된 동물"}</h3>
            <p>날짜 : ${record.date}</p>
            <p>식사 : ${record.meal}</p>
            <p>기록 : ${record.activity}</p>
        </div>
        `;
    });
}
function addSchedule(){
    const petId = document.getElementById("schedulePet").value;
    const type = document.getElementById("scheduleType").value;
    const title = document.getElementById("scheduleTitle").value.trim();
    const dateTime = document.getElementById("scheduleDate").value;
    if(petId === ""){
        alert("반려동물을 선택해주세요.");
        return;
    }
    if(title === ""){
        alert("일정 내용을 입력해주세요.");
        return;
    }
    if(dateTime === ""){
        alert("날짜와 시간을 선택해주세요.");
        return;
    }
    if(new Date(dateTime).getTime() <= Date.now()){
        alert("현재보다 미래의 날짜와 시간을 선택해주세요.");
        return;
    }
    schedules.push({
        id: Date.now(),
        petId: Number(petId),
        type: type,
        title: title,
        dateTime: dateTime,
        completed: false,
        notified: false
    });
    saveData();
    document.getElementById("scheduleTitle").value = "";
    document.getElementById("scheduleDate").value = "";
    renderSchedules();
    alert("건강 관리 일정이 등록되었습니다.");
}
function renderSchedules(){
    const list = document.getElementById("scheduleList");
    if(!list) return;
    list.innerHTML = "";
    if(schedules.length === 0){
        list.innerHTML = "<p>등록된 일정이 없습니다.</p>";
        return;
    }
    schedules.sort((a, b) =>
        new Date(a.dateTime) - new Date(b.dateTime)
    );
    schedules.forEach(schedule => {
        const pet = pets.find(p => p.id === schedule.petId);
        const card = document.createElement("div");
        card.className = "card";
        const title = document.createElement("h3");
        title.textContent = schedule.title;
        const petInfo = document.createElement("p");
        petInfo.textContent = "반려동물 : " +
            (pet ? pet.name : "삭제된 동물");
        const typeInfo = document.createElement("p");
        typeInfo.textContent = "일정 종류 : " + schedule.type;
        const dateInfo = document.createElement("p");
        dateInfo.textContent = "날짜 : " +
            schedule.dateTime.replace("T", " ");
        const status = document.createElement("p");
        status.textContent = schedule.completed ?
            "상태 : 완료" : "상태 : 예정";
        const completeButton = document.createElement("button");
        completeButton.textContent = schedule.completed ?
            "완료 취소" : "완료하기";
        completeButton.onclick = function(){
            toggleSchedule(schedule.id);
        };
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "삭제하기";
        deleteButton.onclick = function(){
            deleteSchedule(schedule.id);
        };
        card.appendChild(title);
        card.appendChild(petInfo);
        card.appendChild(typeInfo);
        card.appendChild(dateInfo);
        card.appendChild(status);
        card.appendChild(completeButton);
        card.appendChild(deleteButton);
        list.appendChild(card);
    });
}
function toggleSchedule(id){
    const schedule = schedules.find(s => s.id === id);
    if(!schedule) return;
    schedule.completed = !schedule.completed;
    saveData();
    renderSchedules();
}
function deleteSchedule(id){
    if(!confirm("이 일정을 삭제하시겠습니까?")){
        return;
    }
    schedules = schedules.filter(s => s.id !== id);
    saveData();
    renderSchedules();
}
function checkScheduleAlerts(){

    const now = new Date();

    schedules.forEach(schedule => {
        const scheduleTime = new Date(schedule.dateTime);
        if(
            scheduleTime <= now &&
            !schedule.completed &&
            !schedule.notified
        )
        {
            schedule.notified = true;
            saveData();
            const pet = pets.find(p => p.id === schedule.petId);
            const petName = pet ? pet.name : "반려동물";
            alert(
                "건강 관리 일정 알림!\n\n" +
                "반려동물 : " + petName + "\n" +
                "일정 : " + schedule.title + "\n" +
                "종류 : " + schedule.type
            );
        }
    });
}
function initCalendar(){
    const select = document.getElementById("schedulePet");
    if(!select) return;
    pets.forEach(pet => {
        const option = document.createElement("option");
        option.value = pet.id;
        option.textContent = pet.name;
        select.appendChild(option);
    });
    renderSchedules();
    checkScheduleAlerts();
    setInterval(checkScheduleAlerts, 30000);
}
function addWeight(){
    const petId = document.getElementById("weightPet").value;
    const date = document.getElementById("weightDate").value;
    const weight = Number(
        document.getElementById("weightValue").value
    );
    if(petId === ""){
        alert("반려동물을 선택해주세요.");
        return;
    }
    if(date === ""){
        alert("측정 날짜를 선택해주세요.");
        return;
    }
    if(!Number.isFinite(weight) || weight <= 0){
        alert("올바른 체중을 입력해주세요.");
        return;
    }
    weightLogs.push({
        id: Date.now(),
        petId: Number(petId),
        date: date,
        weight: weight
    });
    saveData();
    document.getElementById("weightValue").value = "";
    renderWeightList();
    renderWeightChart();
    alert("체중 기록이 저장되었습니다.");
}
function initWeightPage(){
    const weightPet = document.getElementById("weightPet");
    const chartPet = document.getElementById("chartPet");
    if(!weightPet || !chartPet) return;
    pets.forEach(pet => {
        const option1 = document.createElement("option");
        option1.value = pet.id;
        option1.textContent = pet.name;
        const option2 = document.createElement("option");
        option2.value = pet.id;
        option2.textContent = pet.name;
        weightPet.appendChild(option1);
        chartPet.appendChild(option2);
    });
    document.getElementById("weightDate").value =
        new Date().toLocaleDateString("en-CA");
    renderWeightList();
}
let weightChart = null;
function renderWeightChart(){
    const select = document.getElementById("chartPet");
    if(!select) return;
    const petId = Number(select.value);
    const canvas = document.getElementById("weightChart");
    if(weightChart){
        weightChart.destroy();
        weightChart = null;
    }
    if(!petId) return;
    const filteredLogs = weightLogs
        .filter(log => log.petId === petId)
        .sort((a, b) => a.date.localeCompare(b.date));
    const labels = filteredLogs.map(log => log.date);
    const weights = filteredLogs.map(log => log.weight);
    weightChart = new Chart(canvas, {
        type: "line",
        data: {
            labels: labels,

            datasets: [{
                label: "체중 (kg)",
                data: weights,
                borderWidth: 3,
                tension: 0.3,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: "체중 (kg)"
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: "측정 날짜"
                    }
                }
            }
        }
    });
}
function renderWeightList(){
    const list = document.getElementById("weightList");
    if(!list) return;
    list.innerHTML = "";
    if(weightLogs.length === 0){
        list.innerHTML = "<p>등록된 체중 기록이 없습니다.</p>";
        return;
    }
    const sortedLogs = [...weightLogs].sort(
        (a, b) => b.date.localeCompare(a.date)
    );
    sortedLogs.forEach(log => {
        const pet = pets.find(p => p.id === log.petId);
        const card = document.createElement("div");
        card.className = "card";
        const info = document.createElement("p");
        info.textContent =
            (pet ? pet.name : "삭제된 동물") +
            " / " + log.date +
            " / " + log.weight + "kg";
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "삭제하기";
        deleteButton.onclick = function(){
            deleteWeight(log.id);
        };
        card.appendChild(info);
        card.appendChild(deleteButton);
        list.appendChild(card);
    });
}
function deleteWeight(id){
    if(!confirm("이 체중 기록을 삭제하시겠습니까?")){
        return;
    }
    weightLogs = weightLogs.filter(log => log.id !== id);
    saveData();
    renderWeightList();
    renderWeightChart();
}
function renderDashboard(){
    const totalPets = document.getElementById("totalPets");
    if(!totalPets) return;
    document.getElementById("totalPets").textContent =
        pets.length + "마리";
    document.getElementById("totalRecords").textContent =
        records.length + "건";
    const upcoming = schedules.filter(schedule =>
        !schedule.completed &&
        new Date(schedule.dateTime).getTime() > Date.now()
    );
    document.getElementById("totalSchedules").textContent =
        upcoming.length + "건";
    document.getElementById("totalWeights").textContent =
        weightLogs.length + "건";
    renderUpcomingSchedules();
    renderRecentRecords();
}
function renderUpcomingSchedules(){
    const area = document.getElementById("upcomingSchedules");
    if(!area) return;
    area.innerHTML = "";
    const upcoming = schedules
        .filter(schedule =>
            !schedule.completed &&
            new Date(schedule.dateTime).getTime() > Date.now()
        )
        .sort((a, b) =>
            new Date(a.dateTime) - new Date(b.dateTime)
        )
        .slice(0, 3);
    if(upcoming.length === 0){
        area.innerHTML = "<p>예정된 일정이 없습니다.</p>";
        return;
    }
    upcoming.forEach(schedule => {
        const pet = pets.find(p => p.id === Number(schedule.petId));
        const card = document.createElement("div");
        card.className = "card";
        const title = document.createElement("h3");
        title.textContent = schedule.title;
        const petName = document.createElement("p");
        petName.textContent =
            "반려동물 : " + (pet ? pet.name : "삭제된 동물");
        const date = document.createElement("p");
        date.textContent =
            "일정 : " + schedule.dateTime.replace("T", " ");
        const type = document.createElement("p");
        type.textContent = "종류 : " + schedule.type;
        card.append(title, petName, date, type);
        area.appendChild(card);
    });
}
function renderRecentRecords(){
    const area = document.getElementById("recentRecords");
    if(!area) return;
    area.innerHTML = "";
    const recent = [...records]
        .sort((a, b) =>
            String(b.date).localeCompare(String(a.date))
        )
        .slice(0, 3);
    if(recent.length === 0){
        area.innerHTML = "<p>등록된 건강 기록이 없습니다.</p>";
        return;
    }
    recent.forEach(record => {
        const pet = pets.find(p => p.id == record.petId);
        const card = document.createElement("div");
        card.className = "card";
        const name = document.createElement("h3");
        name.textContent = pet ? pet.name : "삭제된 동물";
        const date = document.createElement("p");
        date.textContent = "날짜 : " + record.date;
        const meal = document.createElement("p");
        meal.textContent = "식사 : " + record.meal;
        const activity = document.createElement("p");
        activity.textContent = "기록 : " + record.activity;
        card.append(name, date, meal, activity);
        area.appendChild(card);
    });
}
renderPets();
loadPetSelect();
renderRecords();
initCalendar();
initWeightPage();
renderDashboard();
