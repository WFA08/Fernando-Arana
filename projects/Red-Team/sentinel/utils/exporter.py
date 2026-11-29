import json

from datetime import datetime, timezone
from pathlib import Path
from html import escape



def build_report(target, results, elapsed_time, version):
    report = {
        "framework": "Sentinel",
        "version": version,
        "author": "Fernando Arana | WFA08",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "target": target,
        "scan_type": "TCP Connect",
        "duration": round(elapsed_time, 4),
        "total_ports": len(results),
        "results": results
    }

    return report



def export_json(report):
    reports_dir = Path("reports")

    reports_dir.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now(timezone.utc).strftime(
        "%Y%m%d_%H%M%S_%f"
    )

    filename = reports_dir / f"sentinel_{timestamp}.json"

    with filename.open("w", encoding="utf-8") as file:
        json.dump(report, file, indent=4, ensure_ascii=False)

    return filename



def build_html_rows(results):
    rows = []

    for result in results:
        port = escape(str(result["port"]))
        protocol = escape(result["protocol"])
        status = escape(result["status"])
        service = escape(result["service"])

        if status == "OPEN":
            status_class = "open"
        elif status == "CLOSED":
            status_class = "closed"
        else:
            status_class = "unknown"

        row = f"""
        <tr>
            <td>{port}</td>
            <td>{protocol}</td>
            <td class="{status_class}">{status}</td>
            <td>{service}</td>
        </tr>
        """

        rows.append(row)

    return "\n".join(rows)


def build_html_report(report):
    results = report["results"]

    total = len(results)

    open_ports = sum(
        1 for result in results
        if result["status"] == "OPEN"
    )

    closed_ports = sum(
        1 for result in results
        if result["status"] == "CLOSED"
    )

    unknown_ports = total - open_ports - closed_ports

    if total > 0:
        open_percentage = (open_ports / total) * 100
        closed_percentage = (closed_ports / total) * 100
        unknown_percentage = (unknown_ports / total) * 100
    else:
        open_percentage = 0
        closed_percentage = 0
        unknown_percentage = 0

    rows = build_html_rows(results)
    target = escape(report["target"])
    version = escape(report["version"])
    author = escape(report["author"])
    timestamp = escape(report["timestamp"])
    scan_type = escape(report["scan_type"])
    duration = report["duration"]

    css_path = (
        Path(__file__).resolve().parent.parent
        / "templates"
        / "report.css"
    )

    css = css_path.read_text(encoding="utf-8")
    document = f"""
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Sentinel - Network Reconnaissance Report</title>

    <style>
        {css}
    </style>
</head>

<body>

    <header>
        <h1>SENTINEL</h1>
        <p>Offensive Network Reconnaissance Framework</p>
    </header>

    <section>
        <h2>Assessment Information</h2>

        <p>Target: {target}</p>
        <p>Framework version: {version}</p>
        <p>Scan type: {scan_type}</p>
        <p>Timestamp: {timestamp}</p>
        <p>Scan duration: {duration:.4f} seconds</p>
    </section>


    <section>
        <h2>Scan Summary</h2>

        <div class="stats-grid">

            <div class="stat-card">
                <span>Total Ports</span>
                <strong class="total">{total}</strong>
            </div>

            <div class="stat-card">
                <span>Open Ports</span>
                <strong class="open">{open_ports}</strong>
            </div>

            <div class="stat-card">
                <span>Closed Ports</span>
                <strong class="closed">{closed_ports}</strong>
            </div>

            <div class="stat-card">
                <span>Unknown Ports</span>
                <strong class="unknown">{unknown_ports}</strong>
            </div>

        </div>

        <div class="exposure-overview">
            <h3>Network Exposure Overview</h3>

            <div class="exposure-bar">

                <div class="bar-open"
                     style="width: {open_percentage}%">
                </div>

                <div class="bar-closed"
                     style="width: {closed_percentage}%">
                </div>

                <div class="bar-unknown"
                     style="width: {unknown_percentage}%">
                </div>

            </div>

            <div class="exposure-legend">

                <span class="open">
                    Open: {open_percentage:.1f}%
                </span>

                <span class="closed">
                    Closed: {closed_percentage:.1f}%
                </span>

                <span class="unknown">
                    Unknown: {unknown_percentage:.1f}%
                </span>

            </div>
        </div>

    </section>

    <section>
        <h2>Detailed Scan Results</h2>

        <table>
            <thead>
                <tr>
                    <th>Port</th>
                    <th>Protocol</th>
                    <th>Status</th>
                    <th>Service Hint</th>
                </tr>
            </thead>

            <tbody>
                {rows}
            </tbody>
        </table>

        <p>Service hints are based on port mappings,
           not verified service detection.</p>
    </section>

    <footer>
        <p>Developed by {author}</p>
        <p>Authorized Security Assessment</p>
    </footer>

</body>
</html>
"""

    return document



def export_html(report):
    reports_dir = Path("reports")

    reports_dir.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now(timezone.utc).strftime(
        "%Y%m%d_%H%M%S_%f"
    )

    filename = reports_dir / f"sentinel_{timestamp}.html"

    document = build_html_report(report)

    filename.write_text(document, encoding="utf-8")

    return filename
