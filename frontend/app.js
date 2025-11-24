const backend = "http://localhost:4000/api/leave";

async function requestLeave() {
  const user = document.getElementById("user").value;
  const days = Number(document.getElementById("days").value);
  const reason = document.getElementById("reason").value;

  const res = await fetch(backend + "/request", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, days, reason })
  });

  const data = await res.json();
  document.getElementById("output").innerText = JSON.stringify(data, null, 2);
}

async function loadAll() {
  const res = await fetch(backend + "/all");
  const data = await res.json();
  document.getElementById("output").innerText = JSON.stringify(data, null, 2);
}
