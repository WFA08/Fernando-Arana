
# SENTINEL

### Offensive Network Reconnaissance Framework

![Version](https://img.shields.io/badge/Version-1.0.0-red)
![Python](https://img.shields.io/badge/Python-3-blue)
![Platform](https://img.shields.io/badge/Platform-Linux-lightgrey)
![Tests](https://img.shields.io/badge/Tests-42%20Passed-brightgreen)
![Status](https://img.shields.io/badge/Status-Stable-brightgreen)

## Overview

Sentinel is a modular network reconnaissance framework developed
in Python for authorized security assessments, network exposure
analysis, and penetration testing laboratories.

The framework combines TCP Connect scanning, concurrent execution,
ICMP host discovery, port-based service mapping, and structured
report generation within a professional command-line interface.

Sentinel was designed with an emphasis on modular software
architecture, input validation, error handling, maintainability,
and automated software testing.

## Core Features

- TCP Connect port scanning.
- Multiple port scanning.
- Concurrent execution using ThreadPoolExecutor.
- Optional ICMP host discovery.
- IPv4 address validation.
- TCP port range validation.
- Port-based service identification hints.
- Professional terminal interface powered by Rich.
- Dynamic scan statistics.
- Execution time measurement.
- JSON report generation.
- Standalone HTML security assessment reports.
- Responsive HTML dashboards.
- Dynamic network exposure visualization.
- HTML output escaping.
- Exception handling.
- Standardized CLI exit codes.
- 42 automated tests.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Python 3 | Core framework |
| Socket | TCP network communication |
| ThreadPoolExecutor | Concurrent execution |
| Subprocess | ICMP host discovery |
| Argparse | Command-line interface |
| IPAddress | IPv4 validation |
| Rich | Terminal visualization |
| JSON | Structured data serialization |
| Pathlib | File system management |
| HTML5 | Security assessment reports |
| CSS3 | Responsive report design |
| Unittest | Automated software testing |
| Unittest.mock | Network and process simulation |

## Architecture

Sentinel follows a modular architecture that separates
network reconnaissance, input validation, presentation,
report generation, and automated testing.

```text
sentinel/
├── core/
│   ├── __init__.py
│   ├── scanner.py
│   ├── validator.py
│   ├── services.py
│   └── discovery.py
├── utils/
│   ├── __init__.py
│   ├── interface.py
│   └── exporter.py
├── templates/
│   └── report.css
├── tests/
│   ├── __init__.py
│   ├── test_validator.py
│   ├── test_services.py
│   ├── test_scanner.py
│   ├── test_discovery.py
│   └── test_exporter.py
├── docs/
├── reports/
├── sentinel.py
├── requirements.txt
├── README.md
└── .gitignore
```

## Installation

Navigate to the Sentinel project directory and create
an isolated Python environment.

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
```

ICMP host discovery requires a compatible Linux ping utility.

## Usage

### Display Help

```bash
python3 sentinel.py --help
```

### Display Version

```bash
python3 sentinel.py --version
```

### Basic TCP Connect Scan

```bash
python3 sentinel.py -t 127.0.0.1 -p 80,443,8000,8080
```

### ICMP Host Discovery

```bash
python3 sentinel.py -t 127.0.0.1 -p 8000,8080 -d
```

### JSON Report

```bash
python3 sentinel.py -t 127.0.0.1 -p 8000,8080 --json
```

### HTML Report

```bash
python3 sentinel.py -t 127.0.0.1 -p 8000,8080 --html
```

### Complete Reconnaissance Workflow

```bash
python3 sentinel.py -t 127.0.0.1 -p 22,80,443,8000,8080 -d --json --html
```

## Command-Line Arguments

| Argument | Description |
|----------|-------------|
| -t, --target | Authorized target IPv4 address |
| -p, --ports | Comma-separated TCP ports |
| -d, --discover | Enable ICMP host discovery |
| --json | Export a JSON report |
| --html | Export an HTML report |
| -v, --version | Display framework version |
| -h, --help | Display available arguments |

## Reconnaissance Methodology

Sentinel uses the TCP Connect scanning technique to
determine the accessibility of selected TCP ports.

The scanning engine uses Python sockets to attempt
TCP connections and classify the resulting responses.

| Status | Description |
|--------|-------------|
| OPEN | TCP connection successfully established |
| CLOSED | TCP connection explicitly refused |
| UNKNOWN | Port state could not be conclusively determined |

The concurrent scanning engine uses up to four worker
threads to process multiple ports.

ICMP host discovery is optional. Failure to receive an
ICMP response does not necessarily indicate that a
target is offline.

## Reporting Engine

Sentinel provides two report formats.

### JSON

Structured machine-readable reports designed for
data processing, automation, and integration with
other security tools.

### HTML

Standalone visual reports containing:

- Assessment metadata.
- Target information.
- Framework version.
- UTC timestamp.
- Scan duration.
- Port statistics.
- Network exposure visualization.
- Detailed scan results.
- Responsive dark-themed interface.

Generated reports are stored in the reports directory.

## Error Handling

Sentinel validates user input and handles operating
system errors during report generation.

JSON and HTML exports are processed independently,
allowing one report to be generated even if the
other export fails.

### Exit Codes

| Code | Description |
|------|-------------|
| 0 | Successful execution |
| 1 | Report export failure |
| 2 | Invalid command-line arguments |

## Automated Testing

Sentinel includes 42 automated tests covering its
primary functional modules.

| Module | Tests |
|--------|-------|
| Input validation | 14 |
| Service mapping | 7 |
| TCP scanner | 5 |
| ICMP discovery | 6 |
| Reporting engine | 10 |
| Total | 42 |

Run the complete test suite:

```bash
python3 -m unittest discover -s tests -v
```

Testing includes boundary value analysis, simulated
network responses, exception handling, report integrity,
temporary file management, and HTML output escaping.

All 42 defined tests passed during local validation.

## Security Considerations

Sentinel implements several defensive programming
practices:

- IPv4 address validation.
- TCP port range validation.
- Type validation.
- Controlled subprocess execution.
- Network connection timeouts.
- HTML output escaping.
- Operating system exception handling.
- Independent report export operations.

## Current Limitations

- IPv4 targets only.
- TCP Connect scanning only.
- Linux-oriented ICMP discovery.
- Single-target execution.
- Port-based service hints are not verified service detection.
- No vulnerability detection or exploitation engine.
- An open port does not necessarily indicate a vulnerability.

## Responsible Use

Sentinel is intended exclusively for educational purposes,
authorized penetration testing, controlled laboratory
environments, and legitimate network security assessments.

Users must obtain explicit authorization before scanning
systems or networks they do not own.

## Developer

Fernando Arana | WFA08

Cybersecurity Engineering Student

Focus Areas:

- Offensive Security
- Penetration Testing
- Network Security
- Security Tool Development
- Python Automation
- Red Team Operations

GitHub: https://github.com/WFA08

---

SENTINEL — Offensive Network Reconnaissance Framework
