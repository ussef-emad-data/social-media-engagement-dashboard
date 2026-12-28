/***********************
 * THEME CONFIG
 ***********************/
const theme = {
  purple1: "#1f224f",
  purple2: "#3a165f",
  purple3: "#5b0f4e",
  pink: "#ec4899",
  cyan: "#22d3ee",
  yellow: "#fbbf24",
  red: "#ef4444",
  text: "#ffffff",
  grid: "rgba(255,255,255,0.15)"
};

/***********************
 * GLOBAL DATA
 ***********************/
let rawData = [];

/***********************
 * LOAD DATA
 ***********************/
fetch("data/final_social_media_data.json")
  .then(res => res.json())
  .then(data => {
    rawData = data;
    initFilters(data);
    updateDashboard(data);
  });

/***********************
 * FILTERS
 ***********************/
function initFilters(data) {
  const platformSelect = document.getElementById("platformFilter");
  const platforms = ["All", ...new Set(data.map(d => d.platform))];

  platforms.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    platformSelect.appendChild(opt);
  });

  platformSelect.onchange = applyFilters;
  document.getElementById("engagementFilter").onchange = applyFilters;
}

function applyFilters() {
  const platform = document.getElementById("platformFilter").value;
  const engagement = document.getElementById("engagementFilter").value;

  let df = [...rawData];

  if (platform !== "All") {
    df = df.filter(d => d.platform === platform);
  }

  if (engagement !== "All") {
    df = df.filter(d => d.engagement_level === engagement);
  }

  updateDashboard(df);
}

/***********************
 * DASHBOARD UPDATE
 ***********************/
function updateDashboard(df) {
  if (df.length === 0) return;

  // KPIs
  document.getElementById("kpi-posts").innerText = df.length;

  document.getElementById("kpi-eng").innerText =
    (df.reduce((a, b) => a + b.engagement_rate, 0) / df.length).toFixed(3);

  document.getElementById("kpi-high").innerText =
    ((df.filter(d => d.engagement_level === "High").length / df.length) * 100)
      .toFixed(2) + "%";

  document.getElementById("kpi-sent").innerText =
    (df.reduce((a, b) => a + b.sentiment_score, 0) / df.length).toFixed(3);

  // Charts
  drawEngagementDistribution(df);
  drawPlatformChart(df);
  drawTextVsEngagement(df);
  drawPCA(df);
}

/***********************
 * BASE LAYOUT (IMPORTANT)
 ***********************/
function baseLayout(title) {
  return {
    title: {
      text: title,
      font: { color: theme.text, size: 18 }
    },

    paper_bgcolor: "rgba(0,0,0,0)",   // شفاف
    plot_bgcolor: "rgba(0,0,0,0)",    // شفاف

    font: { color: theme.text },

    xaxis: {
      gridcolor: theme.grid,
      zerolinecolor: theme.grid
    },
    yaxis: {
      gridcolor: theme.grid,
      zerolinecolor: theme.grid
    },

    margin: { t: 50, l: 40, r: 20, b: 40 }
  };
}

/***********************
 * CHARTS
 ***********************/
function drawEngagementDistribution(df) {
  Plotly.newPlot(
    "engagementDist",
    [{
      x: df.map(d => d.engagement_rate),
      type: "histogram",
      marker: { color: theme.pink }
    }],
    baseLayout("Engagement Distribution")
  );
}

function drawPlatformChart(df) {
  const platforms = [...new Set(df.map(d => d.platform))];
  const avgEng = platforms.map(p => {
    const rows = df.filter(d => d.platform === p);
    return rows.reduce((a, b) => a + b.engagement_rate, 0) / rows.length;
  });

  Plotly.newPlot(
    "platformChart",
    [{
      x: platforms,
      y: avgEng,
      type: "bar",
      marker: { color: theme.cyan }
    }],
    baseLayout("Avg Engagement by Platform")
  );
}

function drawTextVsEngagement(df) {
  Plotly.newPlot(
    "textVsEng",
    [{
      x: df.map(d => d.text_length),
      y: df.map(d => d.engagement_rate),
      mode: "markers",
      marker: {
        color: theme.yellow,
        size: 6,
        opacity: 0.7
      }
    }],
    baseLayout("Text Length vs Engagement")
  );
}

function drawPCA(df) {
  Plotly.newPlot(
    "pcaChart",
    [{
      x: df.map(d => d.PC1),
      y: df.map(d => d.PC2),
      mode: "markers",
      marker: {
        size: 7,
        opacity: 0.75,
        color: df.map(d =>
          d.engagement_level === "High" ? theme.red : theme.cyan
        )
      }
    }],
    baseLayout("PCA (PC1 vs PC2)")
  );
}
