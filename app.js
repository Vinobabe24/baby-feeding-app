let feeds = JSON.parse(localStorage.getItem("feeds")) || [];

function addFeed() {
  const time = document.getElementById("time").value;
  const offered = document.getElementById("offered").value;
  const finished = document.getElementById("finished").value;
  const notes = document.getElementById("notes").value;

  if (!time || !finished) {
    alert("Please enter at least time and ounces finished.");
    return;
  }

  const feed = {
    time,
    offered,
    finished,
    notes
  };

  feeds.unshift(feed);
  localStorage.setItem("feeds", JSON.stringify(feeds));

  document.getElementById("time").value = "";
  document.getElementById("offered").value = "";
  document.getElementById("finished").value = "";
  document.getElementById("notes").value = "";

  renderFeeds();
}

function renderFeeds() {
  const log = document.getElementById("log");
  log.innerHTML = "";

  feeds.forEach(feed => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${new Date(feed.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</strong><br>
      Finished: ${feed.finished} oz<br>
      ${feed.offered ? "Offered: " + feed.offered + " oz<br>" : ""}
      ${feed.notes ? "Notes: " + feed.notes : ""}
    `;
    log.appendChild(li);
  });

  if (feeds.length > 0) {
    const last = feeds[0];
    const lastTime = new Date(last.time);
    const now = new Date();
    const diffMins = Math.floor((now - lastTime) / 60000);

    document.getElementById("lastFeed").innerText =
      `⏱️ Last feeding was ${diffMins} minutes ago`;
  }
}

renderFeeds();