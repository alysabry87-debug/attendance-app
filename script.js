let currentUser = null;

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    currentUser = user;
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("attendancePage").style.display = "block";
    document.getElementById("welcome").innerText = "مرحبًا، " + user;
    document.getElementById("today").innerText = new Date().toLocaleDateString('ar-EG');
  } else {
    alert("ادخل اسم المستخدم وكلمة المرور");
  }
}

function markAttendance(type) {
  navigator.geolocation.getCurrentPosition(async position => {
    const lat = position.coords.latitude.toFixed(5);
    const lon = position.coords.longitude.toFixed(5);

    const image = await capturePhoto();

    const log = {
      type,
      time: new Date().toLocaleTimeString(),
      location: `${lat}, ${lon}`,
      image
    };

    saveLog(log);
    displayLogs();
  }, () => {
    alert("يرجى السماح بالوصول للموقع");
  });
}

function capturePhoto() {
  return new Promise(resolve => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.capture = "camera";
    input.onchange = e => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    };
    input.click();
  });
}

function saveLog(log) {
  let logs = JSON.parse(localStorage.getItem("attendanceLogs") || "[]");
  logs.push(log);
  localStorage.setItem("attendanceLogs", JSON.stringify(logs));
}

function displayLogs() {
  let logs = JSON.parse(localStorage.getItem("attendanceLogs") || "[]");
  const table = document.querySelector("#logTable tbody");
  table.innerHTML = "";
  logs.forEach(log => {
    const row = `<tr>
      <td>${log.type}</td>
      <td>${log.time}</td>
      <td>${log.location}</td>
      <td><img src="${log.image}" width="50"></td>
    </tr>`;
    table.innerHTML += row;
  });
}
